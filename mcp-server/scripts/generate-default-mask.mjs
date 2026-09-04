import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, "..");
const dxfPath = process.env.STRATOPCB_DXF_PATH || join(rootDir, "..", "StratoPCB", "stratocaster-pickguard.dxf");
const outPath = process.env.ART_MASK_PATH || join(rootDir, "art", "default-mask.svg");

const lines = readFileSync(dxfPath, "utf8").split(/\r?\n/);
const pairs = [];
for (let i = 0; i < lines.length - 1; i += 2) {
  pairs.push([lines[i].trim(), lines[i + 1].trim()]);
}

function parseEntities() {
  const entities = [];
  let inEntities = false;
  let i = 0;

  while (i < pairs.length) {
    const [code, value] = pairs[i];
    if (code === "2" && value === "ENTITIES") {
      inEntities = true;
      i += 1;
      continue;
    }
    if (!inEntities) {
      i += 1;
      continue;
    }
    if (code === "0" && value === "ENDSEC") {
      break;
    }
    if (code !== "0") {
      i += 1;
      continue;
    }

    const type = value;
    i += 1;
    if (type === "POLYLINE") {
      const entity = { type, layer: null, flags: 0, vertices: [] };
      while (i < pairs.length) {
        const [c, v] = pairs[i];
        if (c === "0" && (v === "VERTEX" || v === "SEQEND")) {
          break;
        }
        if (c === "8" && !entity.layer) entity.layer = v;
        if (c === "70") entity.flags = Number.parseInt(v, 10) || 0;
        i += 1;
      }
      while (i < pairs.length) {
        const [c, v] = pairs[i];
        if (c === "0" && v === "SEQEND") {
          i += 1;
          break;
        }
        if (c === "0" && v === "VERTEX") {
          const vertex = { x: null, y: null };
          i += 1;
          while (i < pairs.length) {
            const [c2, v2] = pairs[i];
            if (c2 === "0") break;
            if (c2 === "10") vertex.x = Number.parseFloat(v2);
            if (c2 === "20") vertex.y = Number.parseFloat(v2);
            i += 1;
          }
          if (vertex.x !== null && vertex.y !== null) {
            entity.vertices.push(vertex);
          }
          continue;
        }
        i += 1;
      }
      entities.push(entity);
      continue;
    }

    if (type === "LWPOLYLINE") {
      const entity = { type, layer: null, flags: 0, vertices: [] };
      let pendingX = null;
      while (i < pairs.length) {
        const [c, v] = pairs[i];
        if (c === "0") break;
        if (c === "8" && !entity.layer) entity.layer = v;
        if (c === "70") entity.flags = Number.parseInt(v, 10) || 0;
        if (c === "10") pendingX = Number.parseFloat(v);
        if (c === "20" && pendingX !== null) {
          entity.vertices.push({ x: pendingX, y: Number.parseFloat(v) });
          pendingX = null;
        }
        i += 1;
      }
      entities.push(entity);
      continue;
    }

    while (i < pairs.length) {
      const [c] = pairs[i];
      if (c === "0") break;
      i += 1;
    }
  }

  return entities;
}

const entities = parseEntities();
const outer = entities.find((entity) => entity.type === "LWPOLYLINE" && !entity.layer?.includes("0") && entity.vertices.length > 1000);
const holes = entities.filter(
  (entity) =>
    entity !== outer &&
    entity.layer === "Edges" &&
    (entity.flags & 1) &&
    entity.vertices.length > 0 &&
    entity.vertices.length < 500,
);

if (!outer) {
  throw new Error("Unable to locate the main pickguard contour in the DXF");
}

const allPoints = [...outer.vertices, ...holes.flatMap((hole) => hole.vertices)];
const xs = allPoints.map((point) => point.x);
const ys = allPoints.map((point) => point.y);
const minX = Math.min(...xs);
const minY = Math.min(...ys);
const maxX = Math.max(...xs);
const maxY = Math.max(...ys);
const width = maxX - minX;
const height = maxY - minY;

function toPath(points, close = true) {
  if (!points.length) return "";
  const start = points[0];
  const parts = [`M ${start.x.toFixed(4)} ${start.y.toFixed(4)}`];
  for (let i = 1; i < points.length; i += 1) {
    const point = points[i];
    parts.push(`L ${point.x.toFixed(4)} ${point.y.toFixed(4)}`);
  }
  if (close) parts.push("Z");
  return parts.join(" ");
}

const paths = [toPath(outer.vertices, true), ...holes.map((hole) => toPath(hole.vertices, true))];

const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX.toFixed(4)} ${minY.toFixed(4)} ${width.toFixed(4)} ${height.toFixed(4)}" width="${width.toFixed(4)}mm" height="${height.toFixed(4)}mm">\n` +
  `<title>Stratocaster pickguard mask</title>\n` +
  `<path d="${paths.join(" ")}" fill="#ffffff" fill-rule="evenodd" stroke="none"/>\n` +
  `</svg>\n`;

writeFileSync(outPath, svg, "utf8");
console.log(`Wrote ${outPath}`);
