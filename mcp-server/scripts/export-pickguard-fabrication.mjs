import { mkdirSync, readdirSync, rmSync, writeFileSync } from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";
import { execFileSync } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, "..");
const boardPath = resolve(
  process.env.STRATOPCB_BOARD_PATH || join(rootDir, "..", "StratoPCB", "stratocaster-pickguard.kicad_pcb"),
);
const outputDir = resolve(process.env.ART_OUTPUT_DIR || join(rootDir, "art", "fabrication", "pickguard"));
const kicadCli = process.env.KICAD_CLI || process.env.KICAD_CLI_PATH || "kicad-cli";

function run(command, args) {
  execFileSync(command, args, {
    stdio: "inherit",
  });
}

function exportFabricationBundle() {
  rmSync(outputDir, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });

  run(kicadCli, [
    "pcb",
    "export",
    "gerbers",
    "--output",
    outputDir,
    "--layers",
    "F.Cu,B.Cu,F.SilkS,B.SilkS,F.Mask,B.Mask",
    "--common-layers",
    "Edge.Cuts",
    "--use-drill-file-origin",
    boardPath,
  ]);

  run(kicadCli, [
    "pcb",
    "export",
    "gerbers",
    "--output",
    outputDir,
    "--layers",
    "Edge.Cuts",
    boardPath,
  ]);

  run(kicadCli, [
    "pcb",
    "export",
    "drill",
    "--output",
    outputDir,
    "--excellon-separate-th",
    "--drill-origin",
    "plot",
    boardPath,
  ]);

  const files = readdirSync(outputDir)
    .filter((file) => !file.startsWith(".") && file !== "manifest.json")
    .sort((a, b) => a.localeCompare(b));

  const manifest = {
    boardPath,
    generatedAt: new Date().toISOString(),
    files,
  };

  writeFileSync(join(outputDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Wrote ${join(outputDir, "manifest.json")}`);
  for (const file of files) {
    console.log(`  ${file}`);
  }
}

exportFabricationBundle();
