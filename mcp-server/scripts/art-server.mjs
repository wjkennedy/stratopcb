import express from "express";
import { existsSync } from "fs";
import { mkdir, readdir, rm, writeFile } from "fs/promises";
import { dirname, join } from "path";
import { randomUUID } from "crypto";
import { execFile } from "child_process";
import { fileURLToPath } from "url";
import { promisify } from "util";
import { tmpdir } from "os";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, "..");
const artDir = join(rootDir, "art");
const webGerberDistDir = process.env.WEBGERBER_DIST_DIR || join(rootDir, "WebGerber", "dist", "utils");
const webGerberWorkerDir =
  process.env.WEBGERBER_WORKER_DIR || join(rootDir, "WebGerber", "dist", "worker");
const renderBundleScript = join(rootDir, "scripts", "render_pickguard_bundle.py");
const importSvgArtScript = join(rootDir, "scripts", "import_svg_art_layers.py");
const packageBundleScript = join(rootDir, "scripts", "package_fabrication_bundle.py");
const sourceBoardPath =
  process.env.STRATOPCB_BOARD_PATH || join(rootDir, "..", "stratocaster-pickguard.kicad_pcb");
const outputDir = process.env.ART_OUTPUT_DIR || join(artDir, "fabrication", "pickguard");
const execFileAsync = promisify(execFile);
const desiredPort = Number(process.env.PORT || 4174);
const desiredHost = process.env.HOST || "127.0.0.1";

if (!existsSync(artDir)) {
  throw new Error(`Missing art workspace directory: ${artDir}`);
}
if (!existsSync(webGerberDistDir)) {
  console.warn(`WebGerber build output not found: ${webGerberDistDir}`);
  console.warn("The art generator will run, but the 3D Gerber viewer needs WEBGERBER_DIST_DIR.");
}

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use("/art", express.static(artDir, { extensions: ["html"] }));
app.use("/webgerber", express.static(webGerberDistDir));
app.use("/webgerber-worker", express.static(webGerberWorkerDir));

app.get("/", (_req, res) => {
  res.redirect("/art/");
});

app.get("/api/status", async (_req, res) => {
  const outputExists = existsSync(outputDir);
  const outputFiles = outputExists
    ? (await readdir(outputDir, { withFileTypes: true })).filter((entry) => entry.isFile()).map((entry) => entry.name)
    : [];

  res.json({
    success: true,
    paths: {
      artDir,
      sourceBoardPath,
      outputDir,
      webGerberDistDir,
      webGerberWorkerDir,
    },
    capabilities: {
      boardAvailable: existsSync(sourceBoardPath),
      outputAvailable: outputExists,
      webGerberAvailable: existsSync(webGerberDistDir),
      workerAvailable: existsSync(webGerberWorkerDir),
      packageAvailable: outputFiles.length > 0,
    },
    outputFiles,
  });
});

app.post("/api/export-pickguard", async (req, res) => {
  try {
    if (!existsSync(sourceBoardPath)) {
      return res.status(400).json({
        success: false,
        message: `Source board not found. Set STRATOPCB_BOARD_PATH to a .kicad_pcb file. Tried: ${sourceBoardPath}`,
      });
    }

    const { svg, preset } = req.body ?? {};
    if (typeof svg !== "string" || !svg.trim()) {
      return res.status(400).json({ success: false, message: "Missing SVG payload" });
    }

    const tempDir = join(tmpdir(), `stratopcb-art-${randomUUID()}`);
    const svgPath = join(tempDir, "generated.svg");
    await mkdir(tempDir, { recursive: true });
    await writeFile(svgPath, svg, "utf8");

    const layer = typeof preset?.layer === "string" ? preset.layer : "F.SilkS";
    const width = Number.isFinite(Number(preset?.width)) ? Number(preset.width) : 160;
    const x = Number.isFinite(Number(preset?.x)) ? Number(preset.x) : 0;
    const y = Number.isFinite(Number(preset?.y)) ? Number(preset.y) : 0;
    const strokeWidth = Number.isFinite(Number(preset?.strokeWidth)) ? Number(preset.strokeWidth) : 0;
    const { stdout } = await execFileAsync("/usr/bin/env", [
      "python3",
      renderBundleScript,
      "--source-board",
      sourceBoardPath,
      "--svg-path",
      svgPath,
      "--output-dir",
      outputDir,
      "--layer",
      layer,
      "--width",
      String(width),
      "--x",
      String(x),
      "--y",
      String(y),
      "--stroke-width",
      String(strokeWidth),
      "--fit-to-board-outline",
    ]);

    const payload = stdout.trim() ? JSON.parse(stdout.trim()) : {};
    return res.json({
      success: true,
      ...payload,
      manifest: "./fabrication/pickguard/manifest.json",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

app.post("/api/package-fabrication", async (req, res) => {
  try {
    const vendor = typeof req.body?.vendor === "string" ? req.body.vendor.toLowerCase() : "";
    if (vendor !== "jlcpcb" && vendor !== "pcbway" && vendor !== "pcbway_uv" && vendor !== "oshpark") {
      return res.status(400).json({
        success: false,
        message: "Vendor must be 'jlcpcb', 'pcbway', 'pcbway_uv', or 'oshpark'",
      });
    }

    const tempDir = join(tmpdir(), `stratopcb-art-package-${randomUUID()}`);
    const zipPath = join(tempDir, `stratocaster-pickguard-${vendor}.zip`);
    await mkdir(tempDir, { recursive: true });

    await execFileAsync("/usr/bin/env", [
      "python3",
      packageBundleScript,
      "--bundle-dir",
      outputDir,
      "--vendor",
      vendor,
      "--output-zip",
      zipPath,
    ]);

    res.setHeader("Content-Type", "application/zip");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="stratocaster-pickguard-${vendor}.zip"`
    );

    return res.sendFile(zipPath, (error) => {
      if (error) {
        console.error(error);
      }
      rm(tempDir, { recursive: true, force: true }).catch(() => {});
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

app.post("/api/import-svg-art", async (req, res) => {
  try {
    if (!existsSync(sourceBoardPath)) {
      return res.status(400).json({
        success: false,
        message: `Source board not found. Set STRATOPCB_BOARD_PATH to a .kicad_pcb file. Tried: ${sourceBoardPath}`,
      });
    }

    const { svg, routeByColor = true, preset } = req.body ?? {};
    if (typeof svg !== "string" || !svg.trim()) {
      return res.status(400).json({ success: false, message: "Missing SVG payload" });
    }

    const tempDir = join(tmpdir(), `stratopcb-art-import-${randomUUID()}`);
    const svgPath = join(tempDir, "art.svg");
    await mkdir(tempDir, { recursive: true });
    await writeFile(svgPath, svg, "utf8");

    const width = Number.isFinite(Number(preset?.width)) ? Number(preset.width) : 160;
    const x = Number.isFinite(Number(preset?.x)) ? Number(preset.x) : 0;
    const y = Number.isFinite(Number(preset?.y)) ? Number(preset.y) : 0;
    const strokeWidth = Number.isFinite(Number(preset?.strokeWidth)) ? Number(preset.strokeWidth) : 0;
    const artSide = preset?.artSide === "back" ? "back" : "front";

    const { stdout } = await execFileAsync("/usr/bin/env", [
      "python3",
      importSvgArtScript,
      "--source-board",
      sourceBoardPath,
      "--svg-path",
      svgPath,
      "--output-dir",
      outputDir,
      "--x",
      String(x),
      "--y",
      String(y),
      "--width",
      String(width),
      "--stroke-width",
      String(strokeWidth),
      "--art-side",
      artSide,
      "--fit-to-board-outline",
      ...(routeByColor ? ["--route-by-color"] : []),
    ]);

    const payload = stdout.trim() ? JSON.parse(stdout.trim()) : {};
    return res.json({
      success: true,
      ...payload,
      manifest: "./fabrication/pickguard/manifest.json",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

function listenOn(portToTry) {
  return new Promise((resolve, reject) => {
    const server = app.listen(portToTry, desiredHost);
    const onListening = () => {
      server.off("error", onError);
      resolve(server);
    };
    const onError = (error) => {
      server.off("listening", onListening);
      reject(error);
    };
    server.once("listening", onListening);
    server.once("error", onError);
  });
}

async function start() {
  for (let candidate = desiredPort; candidate < desiredPort + 10; candidate += 1) {
    try {
      await listenOn(candidate);
      console.log(`StratoPCB art workspace available at http://${desiredHost}:${candidate}/art/`);
      console.log(`Using board: ${sourceBoardPath}`);
      console.log(`Writing fabrication output to: ${outputDir}`);
      return;
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        (error.code === "EADDRINUSE" || error.code === "EPERM")
      ) {
        continue;
      }
      throw error;
    }
  }

  throw new Error(`Unable to find a free port starting at ${desiredPort}`);
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
