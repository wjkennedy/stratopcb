const $ = (id) => document.getElementById(id);
const workspaceTabs = Array.from(document.querySelectorAll("[data-workspace-tab]"));

const state = {
  layer: "F.SilkS",
  mode: "procedural",
  motif: "hex",
  seed: 2718,
  tileSize: 10,
  density: 0.82,
  strokeWidth: 0.16,
  jitter: 0.18,
  rotation: 0,
  width: 160,
  height: 100,
  artX: 0,
  artY: 0,
  artWidth: 160,
  artHeight: 100,
  tileStepX: 160,
  tileStepY: 100,
  foreground: "#f4f1e8",
  background: "#08131d",
  clipToMask: true,
  fitArtToBoard: false,
  tileArtwork: false,
  basicBackSide: false,
  mirror: false,
  mirrorY: false,
  reference: true,
  supplier: "auto",
  paletteAction: "convert",
  uploadedDefaultLayer: "F.SilkS",
  uploadedDarkLayer: "F.Mask",
  artSide: "front",
  artLayerMap: {},
  layerSettings: {},
};

const ui = {};
const runtime = { systemStatus: null };
let mask = null;
let uploadedArtwork = null;
let uploadedArtworkSource = null;
let defaultMaskLoaded = false;
let isSyncingUi = false;

const TARGET_REFERENCE_LAYERS = ["F.SilkS", "B.SilkS", "F.Cu", "B.Cu", "F.Mask", "B.Mask"];

const ART_SIDES = {
  front: { prefix: "F", label: "Front", visibleLayer: "F.SilkS" },
  back: { prefix: "B", label: "Back", visibleLayer: "B.SilkS" },
};

function layerForArtSide(layer, side = state.artSide) {
  const config = ART_SIDES[side] || ART_SIDES.front;
  const suffix = String(layer || "F.SilkS").split(".").slice(1).join(".");
  return `${config.prefix}.${suffix || "SilkS"}`;
}

function routeArtworkToSelectedSide(result) {
  const doc = new DOMParser().parseFromString(result.svg, "image/svg+xml");
  const counts = {};
  for (const element of doc.querySelectorAll("[data-kicad-layer], [data-layer]")) {
    const existing = element.getAttribute("data-kicad-layer") || element.getAttribute("data-layer");
    if (!TARGET_REFERENCE_LAYERS.includes(existing)) continue;
    const routed = layerForArtSide(existing);
    element.setAttribute("data-kicad-layer", routed);
    element.setAttribute("data-layer", routed);
    if (["path", "rect", "circle", "ellipse", "polygon", "polyline", "line", "text", "use"].includes(element.tagName.toLowerCase())) {
      counts[routed] = (counts[routed] || 0) + 1;
    }
  }
  result.svg = new XMLSerializer().serializeToString(doc.documentElement);
  result.counts = counts;
  result.defaultLayer = layerForArtSide(result.defaultLayer);
  result.darkLayer = layerForArtSide(result.darkLayer);
  return result;
}

const SUPPLIER_PROFILES = {
  oshpark: {
    label: "OSHPark",
    match: ["purple", "enig", "gold"],
    mask: "purple",
    finish: "ENIG",
  },
  jlcpcb: {
    label: "JLCPCB",
    match: ["black", "red", "green", "white", "blue", "hasl", "silver"],
    mask: "black/red/green/blue/white",
    finish: "lead-free HASL",
  },
  pcbway: {
    label: "PCBWay",
    match: ["yellow", "matte", "blue", "purple", "finish"],
    mask: "broad mask palette",
    finish: "HASL/ENIG/OSP/etc.",
  },
  pcbway_uv: {
    label: "PCBWay UV",
    match: ["full color", "uv", "photo", "cmyk"],
    mask: "selected mask or white under full-side print",
    finish: "matte UV color print",
  },
};

const DEFAULT_LAYER_SETTINGS = {
  "F.SilkS": {
    mode: "procedural",
    motif: "wave",
    seed: 2718,
    tileSize: 10,
    density: 0.82,
    strokeWidth: 0.16,
    jitter: 0.18,
    rotation: 0,
    foreground: "#f4f1e8",
    background: "#08131d",
  },
  "B.SilkS": {
    mode: "procedural",
    motif: "wave",
    seed: 3118,
    tileSize: 10,
    density: 0.76,
    strokeWidth: 0.14,
    jitter: 0.22,
    rotation: 0,
    foreground: "#d9f2f6",
    background: "#07131a",
  },
  "F.Cu": {
    mode: "trace",
    motif: "wave",
    seed: 4211,
    tileSize: 12,
    density: 0.72,
    strokeWidth: 0.18,
    jitter: 0.24,
    rotation: 0,
    foreground: "#ffcd73",
    background: "#071018",
  },
  "B.Cu": {
    mode: "trace",
    motif: "wave",
    seed: 5112,
    tileSize: 12,
    density: 0.68,
    strokeWidth: 0.18,
    jitter: 0.26,
    rotation: 0,
    foreground: "#c9f9ff",
    background: "#071018",
  },
  "F.Mask": {
    mode: "procedural",
    motif: "wave",
    seed: 6073,
    tileSize: 18,
    density: 0.58,
    strokeWidth: 0.12,
    jitter: 0.16,
    rotation: 0,
    foreground: "#071018",
    background: "#08131d",
  },
  "B.Mask": {
    mode: "procedural",
    motif: "wave",
    seed: 7014,
    tileSize: 18,
    density: 0.52,
    strokeWidth: 0.12,
    jitter: 0.2,
    rotation: 0,
    foreground: "#071018",
    background: "#08131d",
  },
};

function cloneLayerSettings() {
  return Object.fromEntries(
    Object.entries(DEFAULT_LAYER_SETTINGS).map(([layer, settings]) => [layer, { ...settings }]),
  );
}

state.layerSettings = cloneLayerSettings();

function setActivePane(name) {
  document.body.dataset.activePane = name;
  for (const button of workspaceTabs) {
    button.classList.toggle("is-active", button.dataset.workspaceTab === name);
  }
  updateCommandSurfaces();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function mm(value) {
  return Number(value).toFixed(2);
}

function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function seed() {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function mulberry32(a) {
  return function rng() {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededRandom(seed) {
  return mulberry32(xmur3(String(seed))());
}

function paletteForLayer(layer) {
  if (layer === "F.Cu" || layer === "B.Cu") {
    return {
      background: "#071018",
      foreground: "#ffc96b",
      accent: "#88e5d6",
      ink: "#ffd28d",
    };
  }
  if (layer === "B.SilkS") {
    return {
      background: "#07131a",
      foreground: "#d9f2f6",
      accent: "#8ad7ff",
      ink: "#f4f1e8",
    };
  }
  if (layer === "F.Mask" || layer === "B.Mask") {
    return {
      background: "#08131d",
      foreground: "#071018",
      accent: "#79d8c6",
      ink: "#071018",
    };
  }
  return {
    background: "#08131d",
    foreground: "#f4f1e8",
    accent: "#74d7c9",
    ink: "#f8f1da",
  };
}

function parseColor(value) {
  if (!value || value === "none" || value.startsWith("url(")) return null;
  const normalized = value.trim().toLowerCase();
  const named = {
    black: "#000000",
    white: "#ffffff",
    red: "#ff0000",
    green: "#008000",
    blue: "#0000ff",
    purple: "#800080",
    yellow: "#ffff00",
    gold: "#d4af37",
    silver: "#c0c0c0",
  };
  const color = named[normalized] || normalized;
  if (/^#[0-9a-f]{3}$/i.test(color)) {
    return {
      r: Number.parseInt(color[1] + color[1], 16),
      g: Number.parseInt(color[2] + color[2], 16),
      b: Number.parseInt(color[3] + color[3], 16),
      hex: color,
    };
  }
  if (/^#[0-9a-f]{6}$/i.test(color)) {
    return {
      r: Number.parseInt(color.slice(1, 3), 16),
      g: Number.parseInt(color.slice(3, 5), 16),
      b: Number.parseInt(color.slice(5, 7), 16),
      hex: color,
    };
  }
  const rgb = color.match(/rgba?\(([^)]+)\)/);
  if (rgb) {
    const [r, g, b] = rgb[1].split(/[,\s/]+/).map((part) => Number.parseFloat(part)).filter(Number.isFinite);
    if ([r, g, b].every(Number.isFinite)) {
      return { r, g, b, hex: `rgb(${r},${g},${b})` };
    }
  }
  return null;
}

function classifyPcbLayer(color, options = {}) {
  if (!color) return null;
  const { r, g, b } = color;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 85) return options.darkLayer || "F.Mask";
  if (min > 218) return "F.SilkS";
  if (r > 170 && g > 110 && b < 115) return "F.Cu";
  if (r > 120 && b > 120 && g < 120) return "F.Cu";
  if (b > 130 && r < 120) return "F.Mask";
  if (r > 150 && g < 110 && b < 110) return "F.SilkS";
  return "F.SilkS";
}

function colorFamily(color) {
  if (!color) return "unknown";
  const { r, g, b } = color;
  if (r > 120 && b > 120 && g < 120) return "purple";
  if (r > 170 && g > 120 && b < 120) return "gold";
  if (Math.max(r, g, b) < 75) return "black";
  if (Math.min(r, g, b) > 215) return "white";
  if (r > 150 && g < 120 && b < 120) return "red";
  if (g > 130 && r < 140 && b < 140) return "green";
  if (b > 130 && r < 140) return "blue";
  if (r > 170 && g > 170 && b < 130) return "yellow";
  return "mixed";
}

function colorKey(color) {
  if (!color) return "";
  return `${Math.round(color.r)},${Math.round(color.g)},${Math.round(color.b)}`;
}

function luminance(color) {
  if (!color) return Infinity;
  return 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;
}

function recommendSupplier(families) {
  if (families.has("purple") || families.has("gold")) return "oshpark";
  if (families.has("yellow") || families.has("mixed")) return "pcbway";
  return "jlcpcb";
}

function isFullCanvasRect(element, viewBox) {
  if (element.tagName.toLowerCase() !== "rect") return false;
  const x = Number.parseFloat(element.getAttribute("x") || "0");
  const y = Number.parseFloat(element.getAttribute("y") || "0");
  const width = Number.parseFloat(element.getAttribute("width") || "0");
  const height = Number.parseFloat(element.getAttribute("height") || "0");
  if (!width || !height) return false;
  const area = width * height;
  const canvasArea = viewBox.width * viewBox.height;
  if (!canvasArea) return false;
  const coversCanvas = area / canvasArea > 0.82;
  const startsNearOrigin = Math.abs(x - viewBox.x) < viewBox.width * 0.08 && Math.abs(y - viewBox.y) < viewBox.height * 0.08;
  return coversCanvas && startsNearOrigin;
}

function analyzeArtworkSvg(svgText) {
  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.nodeName.toLowerCase() !== "svg") throw new Error("Selected artwork is not a valid SVG");
  const viewBox = parseViewBox(svgEl);
  const colors = new Map();
  for (const element of svgEl.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")) {
    const fill = parseColor(element.getAttribute("fill"));
    const stroke = parseColor(element.getAttribute("stroke"));
    const candidate = fill || stroke;
    if (!candidate) continue;
    const key = colorKey(candidate);
    const entry = colors.get(key) || { key, color: candidate, family: colorFamily(candidate), count: 0, background: false };
    entry.count += 1;
    entry.background ||= Boolean(fill && isFullCanvasRect(element, viewBox));
    colors.set(key, entry);
  }
  return [...colors.values()].sort((a, b) => b.count - a.count);
}

function initialColorLayerMap(analysis) {
  return Object.fromEntries(analysis.map((entry) => [
    entry.key,
    entry.background ? "negative" : state.uploadedDefaultLayer,
  ]));
}

function colorCss(entry) {
  return `rgb(${Math.round(entry.color.r)} ${Math.round(entry.color.g)} ${Math.round(entry.color.b)})`;
}

function renderColorMappings() {
  if (!ui.colorMappings) return;
  const analysis = uploadedArtwork?.analysis || [];
  if (!analysis.length) {
    ui.colorMappings.textContent = "Import an SVG to map each source color to a PCB treatment.";
    return;
  }
  const prefix = ART_SIDES[state.artSide]?.prefix || "F";
  const layerChoices = [
    [`${prefix}.SilkS`, "Silkscreen"],
    [`${prefix}.Cu`, "Exposed copper"],
    [`${prefix}.Mask`, "Solder-mask opening"],
    ["negative", "Negative space (mask color)"],
    ["drill", "Drill / hole — geometry required"],
    ["via", "Via — geometry required"],
  ];
  ui.colorMappings.innerHTML = analysis.map((entry) => {
    const selected = state.artLayerMap[entry.key] || (entry.background ? "negative" : `${prefix}.SilkS`);
    const options = layerChoices.map(([value, label]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`).join("");
    return `<label class="color-mapping-row"><span class="color-mapping-source"><span class="color-mapping-swatch" style="background:${colorCss(entry)}"></span><span>${entry.family} · ${entry.count} shape${entry.count === 1 ? "" : "s"}</span></span><select data-art-color="${entry.key}">${options}</select></label>`;
  }).join("");
}

function convertArtworkSvg(svgText, name = "artwork.svg", options = {}) {
  const supplierPreference = options.supplier || "auto";
  const paletteAction = options.paletteAction || "convert";
  const defaultLayer = TARGET_REFERENCE_LAYERS.includes(options.defaultLayer) ? options.defaultLayer : "F.SilkS";
  const darkLayer = TARGET_REFERENCE_LAYERS.includes(options.darkLayer) ? options.darkLayer : "F.Mask";
  const colorLayerMap = options.colorLayerMap || {};
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, "image/svg+xml");
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.nodeName.toLowerCase() !== "svg") {
    throw new Error("Selected artwork is not a valid SVG");
  }

  const drawableSelector = "path,rect,circle,ellipse,polygon,polyline,line";
  const drawables = Array.from(svgEl.querySelectorAll(drawableSelector));
  if (drawables.length === 0) {
    throw new Error("Artwork SVG does not contain supported drawable elements");
  }

  const counts = {};
  let backgroundColor = null;
  const families = new Set();
  const viewBox = parseViewBox(svgEl);
  let darkestKey = "";
  let darkestLuminance = Infinity;
  for (const element of drawables) {
    const fill = parseColor(element.getAttribute("fill"));
    const stroke = parseColor(element.getAttribute("stroke"));
    if (paletteAction === "convert" && fill && isFullCanvasRect(element, viewBox)) {
      continue;
    }
    const candidate = fill || stroke;
    const candidateLuminance = luminance(candidate);
    if (candidate && candidateLuminance < darkestLuminance) {
      darkestLuminance = candidateLuminance;
      darkestKey = colorKey(candidate);
    }
  }

  for (const element of drawables) {
    const explicit = element.getAttribute("data-kicad-layer") || element.getAttribute("data-layer");
    let layer = TARGET_REFERENCE_LAYERS.includes(explicit) ? explicit : null;
    const fill = parseColor(element.getAttribute("fill"));
    const stroke = parseColor(element.getAttribute("stroke"));
    const candidate = fill || stroke;
    const mappedLayer = candidate ? colorLayerMap[colorKey(candidate)] : null;
    if (candidate) families.add(colorFamily(candidate));
    if (mappedLayer === "negative" || mappedLayer === "drill" || mappedLayer === "via") {
      element.remove();
      continue;
    }
    if (paletteAction === "convert" && fill && isFullCanvasRect(element, viewBox)) {
      backgroundColor = colorFamily(fill);
      element.remove();
      continue;
    }
    if (TARGET_REFERENCE_LAYERS.includes(mappedLayer)) {
      layer = mappedLayer;
    }
    if (!layer && paletteAction === "convert" && candidate && colorKey(candidate) === darkestKey) {
      layer = darkLayer;
    }
    if (!layer && paletteAction === "convert") {
      layer = classifyPcbLayer(candidate, { darkLayer });
    }
    if (!layer) layer = defaultLayer;
    element.setAttribute("data-kicad-layer", layer);
    element.setAttribute("data-layer", layer);
    if (layer.includes("Cu") || layer.includes("SilkS")) {
      if (!element.getAttribute("stroke") && element.tagName.toLowerCase() === "line") {
        element.setAttribute("stroke", element.getAttribute("fill") || "#ffffff");
      }
    }
    counts[layer] = (counts[layer] || 0) + 1;
  }

  const recommendedSupplier = supplierPreference === "auto" ? recommendSupplier(families) : supplierPreference;
  const serializer = new XMLSerializer();
  return {
    name,
    svg: serializer.serializeToString(svgEl),
    counts,
    backgroundColor,
    families: Array.from(families).sort(),
    supplier: recommendedSupplier,
    defaultLayer,
    darkLayer,
  };
}

function motifPath(motif, x, y, size, jitter, rng) {
  const jx = (rng() - 0.5) * jitter * size;
  const jy = (rng() - 0.5) * jitter * size;
  const cx = x + jx;
  const cy = y + jy;
  const s = size;

  if (motif === "hex") {
    const h = s * 0.58;
    return [
      `M ${mm(cx)} ${mm(cy - h)}`,
      `L ${mm(cx + s * 0.5)} ${mm(cy - h * 0.5)}`,
      `L ${mm(cx + s * 0.5)} ${mm(cy + h * 0.5)}`,
      `L ${mm(cx)} ${mm(cy + h)}`,
      `L ${mm(cx - s * 0.5)} ${mm(cy + h * 0.5)}`,
      `L ${mm(cx - s * 0.5)} ${mm(cy - h * 0.5)}`,
      "Z",
    ].join(" ");
  }

  if (motif === "line") {
    return `M ${mm(cx - s * 0.55)} ${mm(cy - s * 0.35)} L ${mm(cx + s * 0.55)} ${mm(cy + s * 0.35)}`;
  }

  if (motif === "wave") {
    const amp = s * 0.18;
    return [
      `M ${mm(cx - s * 0.55)} ${mm(cy)}`,
      `C ${mm(cx - s * 0.3)} ${mm(cy - amp)}, ${mm(cx - s * 0.15)} ${mm(cy + amp)}, ${mm(cx)} ${mm(cy)}`,
      `S ${mm(cx + s * 0.25)} ${mm(cy - amp)}, ${mm(cx + s * 0.55)} ${mm(cy)}`,
    ].join(" ");
  }

  return [
    `M ${mm(cx)} ${mm(cy - s * 0.52)}`,
    `L ${mm(cx + s * 0.52)} ${mm(cy)}`,
    `L ${mm(cx)} ${mm(cy + s * 0.52)}`,
    `L ${mm(cx - s * 0.52)} ${mm(cy)}`,
    "Z",
  ].join(" ");
}

function tracePath(x, y, width, rng, config) {
  const points = [];
  const steps = Math.max(8, Math.round(width / config.tileSize));
  const amp = config.tileSize * (0.3 + config.density * 0.8);
  const phase = rng() * Math.PI * 2;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const px = x + t * width;
    const wave = Math.sin(t * Math.PI * 2 * (1.0 + config.jitter)) * amp;
    const noise = (rng() - 0.5) * config.jitter * amp * 1.2;
    points.push([px, y + wave + noise]);
  }

  const segments = [`M ${mm(points[0][0])} ${mm(points[0][1])}`];
  for (let i = 1; i < points.length; i += 1) {
    const [px, py] = points[i];
    segments.push(`L ${mm(px)} ${mm(py)}`);
  }
  return segments.join(" ");
}

function maskPlacement(maskData, config) {
  const padding = config?.padding ?? 10;
  const source = maskData.viewBox;
  const scale = Math.min(
    (config.width - 2 * padding) / source.width,
    (config.height - 2 * padding) / source.height,
  );
  const translateX = (config.width - source.width * scale) / 2 - source.x * scale;
  const translateY = (config.height - source.height * scale) / 2 - source.y * scale;
  return { scale, translateX, translateY };
}

function buildMaskHitTester(maskData, config = null) {
  if (!maskData?.inner) return null;
  const template = document.createElement("template");
  template.innerHTML = maskData.inner;
  const pathElements = Array.from(template.content.querySelectorAll("path"));
  if (pathElements.length === 0) return null;

  const entries = [];
  for (const element of pathElements) {
    const d = element.getAttribute("d");
    if (!d) continue;
    try {
      entries.push({
        path: new Path2D(d),
        fillRule: element.getAttribute("fill-rule") === "evenodd" ? "evenodd" : "nonzero",
      });
    } catch {
      return null;
    }
  }

  if (entries.length === 0) return null;
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(maskData.viewBox.x + maskData.viewBox.width + 2));
  canvas.height = Math.max(1, Math.ceil(maskData.viewBox.y + maskData.viewBox.height + 2));
  const context = canvas.getContext("2d");
  if (!context) return null;

  const placement = config ? maskPlacement(maskData, config) : null;

  return (x, y) => {
    const testX = placement ? (x - placement.translateX) / placement.scale : x;
    const testY = placement ? (y - placement.translateY) / placement.scale : y;
    return entries.some(({ path, fillRule }) => context.isPointInPath(path, testX, testY, fillRule));
  };
}

function layerGroup(layer, body) {
  return `<g data-layer="${layer}">${body.join("\n")}</g>`;
}

function addProceduralField(target, layer, config, rng, options = {}) {
  const tile = options.tile ?? 10;
  const cols = Math.floor(config.width / tile);
  const rows = Math.floor(config.height / tile);
  const color = options.color ?? "#f4f1e8";
  const stroke = options.stroke ?? 0.12;
  const fill = options.fill ?? color;
  const opacity = options.opacity ?? 0.7;
  const kind = options.kind ?? "mixed";

  for (let row = 0; row <= rows; row += 1) {
    for (let col = 0; col <= cols; col += 1) {
      const x = col * tile + tile * 0.5 + (rng() - 0.5) * tile * 0.18;
      const y = row * tile + tile * 0.5 + (rng() - 0.5) * tile * 0.18;

      if (kind === "mask") {
        const w = tile * (0.42 + rng() * 0.24);
        const h = tile * (0.22 + rng() * 0.16);
        target.push(
          `<rect data-layer="${layer}" x="${mm(x - w / 2)}" y="${mm(y - h / 2)}" width="${mm(w)}" height="${mm(h)}" rx="${mm(Math.min(w, h) * 0.18)}" fill="${fill}" opacity="${opacity.toFixed(3)}" />`,
        );
        continue;
      }

      if (kind === "silk") {
        const size = tile * (0.18 + rng() * 0.15);
        target.push(
          `<circle data-layer="${layer}" cx="${mm(x)}" cy="${mm(y)}" r="${mm(size)}" fill="none" stroke="${color}" stroke-width="${stroke}" opacity="${opacity.toFixed(3)}" />`,
        );
        target.push(
          `<path data-layer="${layer}" d="M ${mm(x - size * 1.6)} ${mm(y)} H ${mm(x + size * 1.6)} M ${mm(x)} ${mm(y - size * 1.6)} V ${mm(y + size * 1.6)}" fill="none" stroke="${color}" stroke-width="${stroke * 0.85}" stroke-linecap="round" opacity="${(opacity * 0.8).toFixed(3)}" />`,
        );
        continue;
      }

      const size = tile * (0.26 + rng() * 0.28);
      const path = rng() > 0.5
        ? motifPath("diamond", x, y, size, 0.12, rng)
        : motifPath("hex", x, y, size, 0.08, rng);
      target.push(
        `<path data-layer="${layer}" d="${path}" fill="${fill}" stroke="${color}" stroke-width="${stroke}" opacity="${opacity.toFixed(3)}" />`,
      );
      if (kind === "copper") {
        target.push(
          `<path data-layer="${layer}" d="${tracePath(x - tile * 0.45, y, tile * 0.9, rng, { ...config, tileSize: tile, density: 0.8, jitter: 0.18 })}" fill="none" stroke="${color}" stroke-width="${stroke * 0.8}" stroke-linecap="round" opacity="${(opacity * 0.85).toFixed(3)}" />`,
        );
      }
    }
  }
}

function addBoundedWaveField(target, layer, config, maskHitTest, rng, options = {}) {
  const lanes = options.lanes ?? 8;
  const inset = options.inset ?? 10;
  const color = options.color ?? "#f4f1e8";
  const stroke = options.stroke ?? 0.12;
  const opacity = options.opacity ?? 0.85;
  const amplitude = options.amplitude ?? config.height * 0.04;
  const thickness = options.thickness ?? 0.8;
  const fill = options.fill ?? "none";
  const cycles = options.cycles ?? 2.4;
  const steps = options.steps ?? 72;
  const width = config.width - inset * 2;
  const laneSpan = (config.height - inset * 2) / lanes;

  for (let lane = 0; lane < lanes; lane += 1) {
    const yBase = inset + laneSpan * (lane + 0.5);
    const waveOffset = (rng() - 0.5) * laneSpan * 0.2;
    const upper = [];
    const lower = [];

    for (let step = 0; step <= steps; step += 1) {
      const t = step / steps;
      const x = inset + width * t;
      const primary = Math.sin(t * Math.PI * 2 * cycles + lane * 0.45 + rng() * 0.08) * amplitude;
      const secondary = Math.sin(t * Math.PI * 2 * (cycles * 2 + 0.5) + lane * 0.8) * amplitude * 0.28;
      const y = yBase + waveOffset + primary + secondary;
      const delta = Math.cos(t * Math.PI * 2 * cycles + lane * 0.4) * thickness;
      const isInside = !maskHitTest || maskHitTest(x, y);
      if (!isInside) {
        if (upper.length > 1) {
          const ribbon = [...upper, ...lower.reverse().map(([px, py]) => [px, py])];
          target.push(
            `<path data-layer="${layer}" d="${ribbon
              .map(([px, py], index) => `${index === 0 ? "M" : "L"} ${mm(px)} ${mm(py)}`)
              .join(" ")} Z" fill="${fill}" stroke="${color}" stroke-width="${stroke}" opacity="${opacity.toFixed(3)}" />`,
          );
        }
        upper.length = 0;
        lower.length = 0;
        continue;
      }

      upper.push([x, y - delta]);
      lower.push([x, y + delta]);
    }

    if (upper.length > 1) {
      const ribbon = [...upper, ...lower.reverse().map(([px, py]) => [px, py])];
      target.push(
        `<path data-layer="${layer}" d="${ribbon
          .map(([px, py], index) => `${index === 0 ? "M" : "L"} ${mm(px)} ${mm(py)}`)
          .join(" ")} Z" fill="${fill}" stroke="${color}" stroke-width="${stroke}" opacity="${opacity.toFixed(3)}" />`,
      );
    }
  }
}

function referenceSettingsFor(layer, config) {
  return config.layerSettings?.[layer] ?? DEFAULT_LAYER_SETTINGS[layer] ?? config;
}

function waveOptionsForLayer(layer, settings, config, overrides = {}) {
  const tile = Number(settings.tileSize) || 12;
  const density = clamp(Number(settings.density) || 0.6, 0.1, 1);
  const jitter = clamp(Number(settings.jitter) || 0.18, 0, 1);
  const baseStroke = clamp(Number(settings.strokeWidth) || 0.12, 0.05, 1.25);
  return {
    color: settings.foreground,
    fill: layer.includes("Mask") ? settings.foreground : "none",
    stroke: baseStroke,
    opacity: layer.includes("Mask") ? 0.96 : 0.88 + density * 0.1,
    lanes: Math.max(3, Math.round(config.height / Math.max(tile * 1.35, 8))),
    amplitude: tile * (0.18 + density * 0.28),
    thickness: layer.includes("SilkS") ? Math.max(0.22, baseStroke * 1.8) : tile * (0.035 + density * 0.035),
    cycles: 1.4 + density * 2.2 + jitter,
    steps: 84,
    ...overrides,
  };
}

function generateReferenceArtwork(config) {
  const width = config.width;
  const height = config.height;
  const topSilk = [];
  const bottomSilk = [];
  const topCopper = [];
  const bottomCopper = [];
  const topMask = [];
  const bottomMask = [];
  const maskHitTest = buildMaskHitTester(mask, config);
  const topSilkSettings = referenceSettingsFor("F.SilkS", config);
  const bottomSilkSettings = referenceSettingsFor("B.SilkS", config);
  const topCopperSettings = referenceSettingsFor("F.Cu", config);
  const bottomCopperSettings = referenceSettingsFor("B.Cu", config);
  const topMaskSettings = referenceSettingsFor("F.Mask", config);
  const bottomMaskSettings = referenceSettingsFor("B.Mask", config);

  addBoundedWaveField(topSilk, "F.SilkS", config, maskHitTest, seededRandom(topSilkSettings.seed), waveOptionsForLayer("F.SilkS", topSilkSettings, config));
  addBoundedWaveField(bottomSilk, "B.SilkS", config, maskHitTest, seededRandom(bottomSilkSettings.seed), waveOptionsForLayer("B.SilkS", bottomSilkSettings, config));
  addBoundedWaveField(topCopper, "F.Cu", config, maskHitTest, seededRandom(topCopperSettings.seed), waveOptionsForLayer("F.Cu", topCopperSettings, config));
  addBoundedWaveField(bottomCopper, "B.Cu", config, maskHitTest, seededRandom(bottomCopperSettings.seed), waveOptionsForLayer("B.Cu", bottomCopperSettings, config));
  addBoundedWaveField(topMask, "F.Mask", config, maskHitTest, seededRandom(topMaskSettings.seed), waveOptionsForLayer("F.Mask", topMaskSettings, config));
  addBoundedWaveField(bottomMask, "B.Mask", config, maskHitTest, seededRandom(bottomMaskSettings.seed), waveOptionsForLayer("B.Mask", bottomMaskSettings, config));

  const buildBody = config.artSide === "back"
    ? [
        layerGroup("B.Cu", bottomCopper),
        layerGroup("B.Mask", bottomMask),
        layerGroup("B.SilkS", bottomSilk),
      ]
    : [
        layerGroup("F.Cu", topCopper),
        layerGroup("F.Mask", topMask),
        layerGroup("F.SilkS", topSilk),
      ];

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}mm" height="${height}mm">`,
    `<defs>`,
    `<style><![CDATA[* { vector-effect: non-scaling-stroke; }]]></style>`,
    ...(mask && config.clipToMask ? [buildClipPath(mask, config)] : []),
    `</defs>`,
    ...(config.includePresentation === false
      ? []
      : [`<rect x="0" y="0" width="${width}" height="${height}" fill="${config.background || "#08131d"}" />`]),
    `<g${mask && config.clipToMask ? ' clip-path="url(#board-mask)"' : ""}>`,
    ...buildBody,
    `</g>`,
    `</svg>`,
  ].join("\n");
}

function generateArtwork(config) {
  if (config.reference) {
    return generateReferenceArtwork(config);
  }

  const rng = seededRandom(config.seed);
  const palette = paletteForLayer(config.layer);
  const foreground = config.foreground || palette.foreground;
  const background = config.background || palette.background;
  const accent = palette.accent;
  const viewWidth = config.width;
  const viewHeight = config.height;
  const cols = Math.ceil(viewWidth / config.tileSize) + 2;
  const rows = Math.ceil(viewHeight / config.tileSize) + 2;
  const half = config.tileSize / 2;
  const stroke = clamp(config.strokeWidth, 0.05, 2.0);
  const density = clamp(config.density, 0.02, 1);
  const rotation = config.rotation;

  const maskMarkup = mask && config.clipToMask ? buildClipPath(mask, config) : "";
  const clipUrl = mask && config.clipToMask ? ' clip-path="url(#board-mask)"' : "";
  const mirrorTransform = config.mirror ? ` translate(${viewWidth}, 0) scale(-1, 1)` : "";
  const groupTransform = `transform="rotate(${rotation} ${viewWidth / 2} ${viewHeight / 2})${mirrorTransform}"`;
  const elements = [];
  const maskHitTest = config.includePresentation === false ? buildMaskHitTester(mask, config) : null;

  if (config.mode === "trace") {
    const laneCount = Math.max(4, Math.round(viewHeight / Math.max(config.tileSize * 1.5, 8)));
    const laneGap = viewHeight / (laneCount + 1);
    for (let i = 1; i <= laneCount; i += 1) {
      const y = i * laneGap;
      if (maskHitTest && !maskHitTest(viewWidth / 2, y)) continue;
      const path = tracePath(-viewWidth * 0.1, y, viewWidth * 1.2, rng, config);
      elements.push(
        `<path d="${path}" fill="none" stroke="${foreground}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" opacity="${0.72 + rng() * 0.2}" />`,
      );
      if (rng() < 0.5) {
        const offset = (rng() - 0.5) * laneGap * 0.45;
        const child = tracePath(-viewWidth * 0.08, y + offset, viewWidth * 1.1, rng, config);
        elements.push(
          `<path d="${child}" fill="none" stroke="${accent}" stroke-width="${stroke * 0.78}" stroke-linecap="round" stroke-linejoin="round" opacity="0.36" />`,
        );
      }
    }
  } else if (config.mode === "stipple") {
    const count = Math.round(viewWidth * viewHeight * density * 0.012);
    for (let i = 0; i < count; i += 1) {
      const x = rng() * viewWidth;
      const y = rng() * viewHeight;
      if (maskHitTest && !maskHitTest(x, y)) continue;
      const r = config.tileSize * (0.12 + rng() * 0.45);
      const opacity = 0.22 + rng() * 0.72;
      elements.push(
        `<circle cx="${mm(x)}" cy="${mm(y)}" r="${mm(r)}" fill="${foreground}" opacity="${opacity.toFixed(3)}" />`,
      );
    }
  } else {
    for (let row = -1; row < rows; row += 1) {
      for (let col = -1; col < cols; col += 1) {
        const x = col * config.tileSize + half;
        const y = row * config.tileSize + half;
        if (maskHitTest && !maskHitTest(x, y)) continue;
        const chance = density * (0.6 + rng() * 0.8);
        if (rng() > chance) continue;

        if (config.mode === "procedural" && rng() < 0.5) {
          const width = config.tileSize * (0.5 + rng() * 0.8);
          const path = tracePath(x - width / 2, y, width, rng, config);
          elements.push(
            `<path d="${path}" fill="none" stroke="${foreground}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" opacity="${0.5 + rng() * 0.4}" />`,
          );
          continue;
        }

        const size = config.tileSize * (0.5 + rng() * 0.75);
        const path = motifPath(config.motif, x, y, size, config.jitter, rng);
        const waveOnlyStroke = config.motif === "wave";
        const fill = waveOnlyStroke || config.layer.includes("Cu") ? "none" : foreground;
        const strokeColor = config.layer.includes("Cu") ? foreground : waveOnlyStroke ? foreground : accent;
        const fillOpacity = fill === "none" ? null : (0.7 + rng() * 0.25).toFixed(3);
        elements.push(
          `<path d="${path}" fill="${fill}"${fillOpacity ? ` fill-opacity="${fillOpacity}"` : ""} stroke="${strokeColor}" stroke-width="${stroke}" stroke-linejoin="round" stroke-linecap="round" opacity="${0.7 + rng() * 0.3}" />`,
        );
      }
    }
  }

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewWidth} ${viewHeight}" width="${viewWidth}mm" height="${viewHeight}mm">`,
    `<metadata>`,
    `layer=${config.layer}`,
    `mode=${config.mode}`,
    `seed=${config.seed}`,
    `tileSize=${config.tileSize}`,
    `density=${config.density}`,
    `strokeWidth=${config.strokeWidth}`,
    `jitter=${config.jitter}`,
    `rotation=${config.rotation}`,
    `</metadata>`,
    `<defs>`,
    `<style><![CDATA[* { vector-effect: non-scaling-stroke; }]]></style>`,
    ...(config.includePresentation === false ? [] : [maskMarkup]),
    `</defs>`,
    ...(config.includePresentation === false
      ? []
      : [`<rect x="0" y="0" width="${viewWidth}" height="${viewHeight}" fill="${background}" />`]),
    `<g ${groupTransform}${config.includePresentation === false ? "" : clipUrl}>`,
    ...elements,
    `</g>`,
    ...(config.includePresentation === false
      ? []
      : [
          `<rect x="0.5" y="0.5" width="${viewWidth - 1}" height="${viewHeight - 1}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="0.5" />`,
        ]),
    `</svg>`,
  ].join("\n");
}

function buildClipPath(maskData, config) {
  const { scale, translateX, translateY } = maskPlacement(maskData, config);
  return [
    `<clipPath id="board-mask" clipPathUnits="userSpaceOnUse">`,
    `<g transform="translate(${mm(translateX)} ${mm(translateY)}) scale(${scale})">`,
    maskData.inner,
    `</g>`,
    `</clipPath>`,
  ].join("\n");
}

function readSvgParts(svgText) {
  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.nodeName.toLowerCase() !== "svg") {
    throw new Error("Artwork source is not an SVG");
  }
  return {
    viewBox: parseViewBox(svgEl),
    inner: svgEl.innerHTML,
  };
}

function placementFor(config) {
  if (config.fitArtToBoard) {
    return {
      x: 0,
      y: 0,
      width: config.width,
      height: config.height,
    };
  }
  return {
    x: Number(config.artX) || 0,
    y: Number(config.artY) || 0,
    width: Math.max(0.001, Number(config.artWidth) || config.width),
    height: Math.max(0.001, Number(config.artHeight) || config.height),
  };
}

function boardMaskClipPath(config) {
  if (!mask || !config.clipToMask) return "";
  return [
    `<clipPath id="board-mask" clipPathUnits="userSpaceOnUse">`,
    `<g transform="translate(${-mask.viewBox.x} ${-mask.viewBox.y})">`,
    mask.inner,
    `</g>`,
    `</clipPath>`,
  ].join("\n");
}

function qrLikeModules(payload, size = 21) {
  const modules = Array.from({ length: size }, () => Array(size).fill(false));
  const addFinder = (x0, y0) => {
    for (let y = 0; y < 7; y += 1) {
      for (let x = 0; x < 7; x += 1) {
        const border = x === 0 || y === 0 || x === 6 || y === 6;
        const center = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        modules[y0 + y][x0 + x] = border || center;
      }
    }
  };
  addFinder(0, 0);
  addFinder(size - 7, 0);
  addFinder(0, size - 7);

  let hash = 2166136261;
  for (const char of payload) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const inFinder =
        (x < 8 && y < 8) ||
        (x >= size - 8 && y < 8) ||
        (x < 8 && y >= size - 8);
      if (inFinder) continue;
      hash ^= x * 374761393 + y * 668265263;
      hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
      modules[y][x] = (hash & 3) === 0 || ((x + y) % 7 === 0 && (hash & 1) === 1);
    }
  }
  return modules;
}

const WORDMARK_GLYPHS = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
};

function bitmapTextRects(text, x, y, moduleSize, layer = "B.SilkS") {
  const rects = [];
  let cursorX = x;
  for (const rawChar of text.toUpperCase()) {
    if (rawChar === " ") {
      cursorX += moduleSize * 3;
      continue;
    }
    const glyph = WORDMARK_GLYPHS[rawChar];
    if (!glyph) {
      cursorX += moduleSize * 4;
      continue;
    }
    glyph.forEach((row, rowIndex) => {
      for (let colIndex = 0; colIndex < row.length; colIndex += 1) {
        if (row[colIndex] !== "1") continue;
        rects.push(
          `<rect data-kicad-layer="${layer}" data-layer="${layer}" x="${mm(cursorX + colIndex * moduleSize)}" y="${mm(y + rowIndex * moduleSize)}" width="${mm(moduleSize * 0.86)}" height="${mm(moduleSize * 0.86)}" fill="#ffffff" />`,
        );
      }
    });
    cursorX += moduleSize * 6;
  }
  return rects;
}

function buildBackMakerMark(config) {
  if (!config.basicBackSide) return "";
  const markWidth = Math.min(58, config.width * 0.34);
  const markHeight = 18;
  const margin = Math.max(6, Math.min(config.width, config.height) * 0.045);
  const x = Math.max(margin, config.width - markWidth - margin);
  const y = Math.max(margin, config.height - markHeight - margin);
  const qrSize = markHeight;
  const moduleSize = qrSize / 21;
  const qrX = x;
  const qrY = y;
  const textX = x + qrSize + 3.2;
  const textY = y + 4.2;
  const modules = qrLikeModules("https://stratopcb.com");
  const cells = [];
  modules.forEach((row, rowIndex) => {
    row.forEach((enabled, colIndex) => {
      if (!enabled) return;
      cells.push(
        `<rect data-kicad-layer="B.SilkS" data-layer="B.SilkS" x="${mm(qrX + colIndex * moduleSize)}" y="${mm(qrY + rowIndex * moduleSize)}" width="${mm(moduleSize * 0.86)}" height="${mm(moduleSize * 0.86)}" fill="#ffffff" />`,
      );
    });
  });
  const wordmark = bitmapTextRects("StratoPCB", textX, textY, 0.58);

  return [
    `<g data-layer="B.SilkS" data-kicad-layer="B.SilkS">`,
    ...cells,
    ...wordmark,
    `<rect data-kicad-layer="B.SilkS" data-layer="B.SilkS" x="${mm(textX)}" y="${mm(textY + 5.2)}" width="${mm(markWidth - qrSize - 3.2)}" height="0.45" fill="#ffffff" />`,
    `</g>`,
  ].join("\n");
}

function buildPlacedArtworkSvg(sourceSvg, config, options = {}) {
  const source = readSvgParts(sourceSvg);
  const placement = placementFor(config);
  const sx = placement.width / source.viewBox.width;
  const sy = placement.height / source.viewBox.height;
  const mirrorTranslateX = config.mirror ? placement.width : 0;
  const mirrorTranslateY = config.mirrorY ? placement.height : 0;
  const mirrorScaleX = config.mirror ? -1 : 1;
  const mirrorScaleY = config.mirrorY ? -1 : 1;
  const clipPath = boardMaskClipPath(config);
  const clipAttr = clipPath ? ' clip-path="url(#board-mask)"' : "";
  const background = options.includePresentation
    ? `<rect x="0" y="0" width="${mm(config.width)}" height="${mm(config.height)}" fill="${config.background || "#08131d"}" opacity="0.42" />`
    : "";
  const outline = options.includePresentation
    ? `<rect x="0" y="0" width="${mm(config.width)}" height="${mm(config.height)}" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="0.4" />`
    : "";
  const placementBox = options.includePresentation
    ? `<rect x="${mm(placement.x)}" y="${mm(placement.y)}" width="${mm(placement.width)}" height="${mm(placement.height)}" fill="none" stroke="#f2b35f" stroke-width="0.55" stroke-dasharray="3 2" />`
    : "";
  const backMakerMark = buildBackMakerMark(config);
  const stepX = Math.max(0.001, Number(config.tileStepX) || placement.width);
  const stepY = Math.max(0.001, Number(config.tileStepY) || placement.height);
  const tileOrigins = [];
  if (config.tileArtwork) {
    let startX = placement.x;
    let startY = placement.y;
    while (startX > 0) startX -= stepX;
    while (startY > 0) startY -= stepY;
    for (let y = startY; y < config.height + stepY; y += stepY) {
      for (let x = startX; x < config.width + stepX; x += stepX) {
        tileOrigins.push([x, y]);
      }
    }
  } else {
    tileOrigins.push([placement.x, placement.y]);
  }
  const artworkGroups = tileOrigins.map(([x, y]) => [
    `<g transform="translate(${mm(x)} ${mm(y)}) translate(${mm(mirrorTranslateX)} ${mm(mirrorTranslateY)}) scale(${mirrorScaleX} ${mirrorScaleY}) scale(${sx} ${sy}) translate(${-source.viewBox.x} ${-source.viewBox.y})">`,
    source.inner,
    `</g>`,
  ].join("\n"));

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${mm(config.width)} ${mm(config.height)}" width="${mm(config.width)}mm" height="${mm(config.height)}mm">`,
    `<defs>`,
    `<style><![CDATA[* { vector-effect: non-scaling-stroke; }]]></style>`,
    clipPath,
    `</defs>`,
    background,
    `<g${clipAttr}>`,
    ...artworkGroups,
    backMakerMark,
    `</g>`,
    outline,
    placementBox,
    `</svg>`,
  ].join("\n");
}

function currentSourceArtworkSvg() {
  return uploadedArtwork?.svg || generateArtwork({ ...state, padding: 10, includePresentation: false });
}

function previewSvgByPcbLayer(svgText) {
  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const colors = {
    "F.SilkS": "#f4f1e8",
    "B.SilkS": "#d9f2f6",
    "F.Cu": "#ffc96b",
    "B.Cu": "#c9f9ff",
    // An art mask opening reveals the finished copper beneath it.
    "F.Mask": "#ffc96b",
    "B.Mask": "#c9f9ff",
  };
  for (const element of doc.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")) {
    const layer = element.getAttribute("data-kicad-layer") || element.getAttribute("data-layer");
    const color = colors[layer];
    if (!color) continue;
    if (element.getAttribute("fill") !== "none") element.setAttribute("fill", color);
    if (element.getAttribute("stroke")) element.setAttribute("stroke", color);
  }
  return new XMLSerializer().serializeToString(doc.documentElement);
}

function currentBoardSpaceArtworkSvg(options = {}) {
  const source = currentSourceArtworkSvg();
  return buildPlacedArtworkSvg(options.includePresentation ? previewSvgByPcbLayer(source) : source, state, options);
}

function collectState() {
  if (isSyncingUi) {
    return;
  }
  const activeLayer = state.layer;
  state.layer = ui.layer.value;
  state.mode = ui.mode.value;
  state.motif = ui.motif.value;
  state.seed = Number(ui.seed.value);
  state.tileSize = Number(ui.tileSize.value);
  state.density = Number(ui.density.value);
  state.strokeWidth = Number(ui.strokeWidth.value);
  state.jitter = Number(ui.jitter.value);
  state.rotation = Number(ui.rotation.value);
  state.width = Number(ui.width.value);
  state.height = Number(ui.height.value);
  state.artX = Number(ui.artX.value);
  state.artY = Number(ui.artY.value);
  state.artWidth = Number(ui.artWidth.value);
  state.artHeight = Number(ui.artHeight.value);
  state.tileStepX = Number(ui.tileStepX.value);
  state.tileStepY = Number(ui.tileStepY.value);
  state.foreground = ui.foreground.value;
  state.background = ui.background.value;
  state.clipToMask = ui.clipToMask.checked;
  state.fitArtToBoard = ui.fitArtToBoard.checked;
  state.tileArtwork = ui.tileArtwork.checked;
  state.basicBackSide = ui.basicBackSide.checked;
  state.mirror = ui.mirror.checked;
  state.mirrorY = ui.mirrorY.checked;
  state.supplier = ui.supplier?.value || state.supplier;
  state.paletteAction = ui.paletteAction?.value || state.paletteAction;
  state.uploadedDefaultLayer = ui.uploadedDefaultLayer?.value || state.uploadedDefaultLayer;
  state.uploadedDarkLayer = ui.uploadedDarkLayer?.value || state.uploadedDarkLayer;
  state.artSide = ui.artSide?.value || state.artSide;
  state.layerSettings[activeLayer] = {
    mode: state.mode,
    motif: state.motif,
    seed: state.seed,
    tileSize: state.tileSize,
    density: state.density,
    strokeWidth: state.strokeWidth,
    jitter: state.jitter,
    rotation: state.rotation,
    foreground: state.foreground,
    background: state.background,
  };
}

function persistActiveLayerSettingsFromUi() {
  if (isSyncingUi) {
    return;
  }
  state.layerSettings[state.layer] = {
    mode: ui.mode.value,
    motif: ui.motif.value,
    seed: Number(ui.seed.value),
    tileSize: Number(ui.tileSize.value),
    density: Number(ui.density.value),
    strokeWidth: Number(ui.strokeWidth.value),
    jitter: Number(ui.jitter.value),
    rotation: Number(ui.rotation.value),
    foreground: ui.foreground.value,
    background: ui.background.value,
  };
}

function applyActiveLayerSettings() {
  const settings = referenceSettingsFor(state.layer, state);
  isSyncingUi = true;
  state.mode = settings.mode;
  state.motif = settings.motif;
  state.seed = settings.seed;
  state.tileSize = settings.tileSize;
  state.density = settings.density;
  state.strokeWidth = settings.strokeWidth;
  state.jitter = settings.jitter;
  state.rotation = settings.rotation;
  state.foreground = settings.foreground;
  state.background = settings.background;

  ui.layer.value = state.layer;
  ui.mode.value = state.mode;
  ui.motif.value = state.motif;
  ui.seed.value = String(state.seed);
  ui.tileSize.value = String(state.tileSize);
  ui.density.value = String(state.density);
  ui.strokeWidth.value = String(state.strokeWidth);
  ui.jitter.value = String(state.jitter);
  ui.rotation.value = String(state.rotation);
  ui.foreground.value = state.foreground;
  ui.background.value = state.background;
  ui.foreground.dataset.custom = "1";
  ui.background.dataset.custom = "1";
  isSyncingUi = false;
}

function syncReadouts() {
  ui.seedReadout.value = String(state.seed);
  ui.tileSizeReadout.value = `${state.tileSize} mm`;
  ui.densityReadout.value = state.density.toFixed(2);
  ui.strokeWidthReadout.value = `${state.strokeWidth.toFixed(2)} mm`;
  ui.jitterReadout.value = state.jitter.toFixed(2);
  ui.rotationReadout.value = `${state.rotation} deg`;
}

function updatePalette() {
  const palette = paletteForLayer(state.layer);
  if (!ui.foreground.dataset.custom) {
    ui.foreground.value = palette.foreground;
  }
  if (!ui.background.dataset.custom) {
    ui.background.value = palette.background;
  }
  for (const button of ui.layerPalettes ?? []) {
    button.classList.toggle("is-active", button.dataset.layerPalette === state.layer);
  }
}

function render() {
  collectState();
  if (state.fitArtToBoard) {
    state.artX = 0;
    state.artY = 0;
    state.artWidth = state.width;
    state.artHeight = state.height;
    state.tileStepX = state.artWidth;
    state.tileStepY = state.artHeight;
    ui.artX.value = String(state.artX);
    ui.artY.value = String(state.artY);
    ui.artWidth.value = String(Number(state.artWidth.toFixed(4)));
    ui.artHeight.value = String(Number(state.artHeight.toFixed(4)));
    ui.tileStepX.value = String(Number(state.tileStepX.toFixed(4)));
    ui.tileStepY.value = String(Number(state.tileStepY.toFixed(4)));
  }
  syncReadouts();
  updatePalette();
  renderOrientationStatus();
  const svg = currentBoardSpaceArtworkSvg({ includePresentation: true });
  ui.preview.innerHTML = svg;
  ui.presetJson.textContent = JSON.stringify(
    {
      ...state,
      layerSettings: state.layerSettings,
      uploadedArtwork: uploadedArtwork
        ? {
            name: uploadedArtwork.name,
            supplier: uploadedArtwork.supplier,
            backgroundColor: uploadedArtwork.backgroundColor,
            defaultLayer: uploadedArtwork.defaultLayer,
            darkLayer: uploadedArtwork.darkLayer,
            counts: uploadedArtwork.counts,
            families: uploadedArtwork.families,
          }
        : null,
      mask: mask ? { name: mask.name, viewBox: mask.viewBox } : null,
    },
    null,
    2,
  );
  ui.status.textContent = `${state.layer} / ${state.mode}`;
  updateCommandSurfaces();
}

function setCustomColor(target, value) {
  target.dataset.custom = "1";
  target.value = value;
}

function bindRangeOutput(input, output, formatter) {
  const update = () => {
    output.textContent = formatter(Number(input.value));
    render();
  };
  input.addEventListener("input", update);
  update();
}

function parseViewBox(svgEl) {
  const viewBox = svgEl.getAttribute("viewBox");
  if (viewBox) {
    const [x, y, width, height] = viewBox.split(/[\s,]+/).map(Number);
    return { x, y, width, height };
  }
  const width = Number.parseFloat(svgEl.getAttribute("width") || "160");
  const height = Number.parseFloat(svgEl.getAttribute("height") || "100");
  return { x: 0, y: 0, width, height };
}

function extractMask(svgText, name = "mask.svg") {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, "image/svg+xml");
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.nodeName.toLowerCase() !== "svg") {
    throw new Error("Selected file is not a valid SVG");
  }
  const fragment = svgEl.innerHTML.trim();
  if (!fragment) {
    throw new Error("SVG file does not contain drawable content");
  }
  return {
    name,
    inner: fragment,
    viewBox: parseViewBox(svgEl),
  };
}

async function handleMaskFile(file) {
  const text = await file.text();
  mask = extractMask(text, file.name);
  state.width = Number(mask.viewBox.width.toFixed(4));
  state.height = Number(mask.viewBox.height.toFixed(4));
  state.artX = 0;
  state.artY = 0;
  state.artWidth = state.width;
  state.artHeight = state.height;
  ui.width.value = String(state.width);
  ui.height.value = String(state.height);
  ui.artX.value = String(state.artX);
  ui.artY.value = String(state.artY);
  ui.artWidth.value = String(state.artWidth);
  ui.artHeight.value = String(state.artHeight);
  ui.status.textContent = `loaded ${file.name}`;
  render();
}

async function loadDefaultMask() {
  if (defaultMaskLoaded) {
    return;
  }
  try {
    const response = await fetch("./default-mask.svg", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const text = await response.text();
    mask = extractMask(text, "default-mask.svg");
    defaultMaskLoaded = true;
    ui.status.textContent = "loaded default pickguard mask";
    render();
  } catch (error) {
    ui.status.textContent = `default mask unavailable: ${error.message}`;
  }
}

async function ensureMaskLoaded() {
  if (mask) {
    return true;
  }
  await loadDefaultMask();
  return Boolean(mask);
}

function renderSystemStatus(payload) {
  if (!ui.systemStatus) return;
  const caps = payload?.capabilities || {};
  const paths = payload?.paths || {};
  const rows = [
    ["Board", caps.boardAvailable, paths.sourceBoardPath],
    ["Gerbers", caps.outputAvailable, paths.outputDir],
    ["WebGerber", caps.webGerberAvailable, paths.webGerberDistDir],
    ["Package", caps.packageAvailable, `${payload?.outputFiles?.length || 0} exported files`],
  ];
  ui.systemStatus.innerHTML = rows
    .map(([label, ok, detail]) => {
      const className = ok ? "ready" : "blocked";
      const stateLabel = ok ? "ready" : "missing";
      return `<div><strong>${label}</strong> <span class="${className}">${stateLabel}</span><br>${String(detail || "")}</div>`;
    })
    .join("");
}

function syncPlacementInputs() {
  ui.artX.value = String(Number(state.artX.toFixed(4)));
  ui.artY.value = String(Number(state.artY.toFixed(4)));
  ui.artWidth.value = String(Number(state.artWidth.toFixed(4)));
  ui.artHeight.value = String(Number(state.artHeight.toFixed(4)));
  ui.tileStepX.value = String(Number(state.tileStepX.toFixed(4)));
  ui.tileStepY.value = String(Number(state.tileStepY.toFixed(4)));
  ui.fitArtToBoard.checked = state.fitArtToBoard;
  ui.tileArtwork.checked = state.tileArtwork;
  ui.basicBackSide.checked = state.basicBackSide;
}

function setPlacementFromSource(svgText) {
  const source = readSvgParts(svgText);
  state.fitArtToBoard = false;
  state.artX = 0;
  state.artY = 0;
  state.artWidth = Number(source.viewBox.width.toFixed(4));
  state.artHeight = Number(source.viewBox.height.toFixed(4));
  state.tileStepX = state.artWidth;
  state.tileStepY = state.artHeight;
  syncPlacementInputs();
}

function renderArtStatus() {
  if (!ui.artStatus) return;
  if (!uploadedArtwork) {
    ui.artStatus.textContent = "upload an SVG artwork file to classify colors";
    return;
  }
  const supplier = SUPPLIER_PROFILES[uploadedArtwork.supplier];
  const layerRows = Object.entries(uploadedArtwork.counts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([layer, count]) => `${layer}: ${count}`)
    .join(", ");
  ui.artStatus.innerHTML = [
    `<div><strong>Artwork</strong> ${uploadedArtwork.name}</div>`,
    uploadedArtwork.backgroundColor
      ? `<div><strong>Background</strong> ${uploadedArtwork.backgroundColor} treated as supplier material, not imported art</div>`
      : "",
    `<div><strong>Colors</strong> ${uploadedArtwork.families.join(", ") || "unknown"}</div>`,
    `<div><strong>Layers</strong> ${layerRows || "none"}</div>`,
    `<div><strong>Mapping</strong> default ${uploadedArtwork.defaultLayer}, darkest ${uploadedArtwork.darkLayer}</div>`,
    Object.values(state.artLayerMap).some((value) => value === "drill" || value === "via")
      ? `<div><strong>Geometry required</strong> drill/via source colors are excluded from SVG art and must be created as board geometry.</div>`
      : "",
    `<div><strong>Supplier</strong> <span class="ready">${supplier?.label || uploadedArtwork.supplier}</span> ${supplier?.mask || ""} / ${supplier?.finish || ""}</div>`,
  ].join("");
}

function renderOrientationStatus() {
  if (!ui.orientationStatus) return;
  const side = ART_SIDES[state.artSide] || ART_SIDES.front;
  ui.orientationStatus.innerHTML = state.artSide === "front"
    ? `<strong>Visible installed face: Front.</strong> Artwork will be routed to F.SilkS, F.Cu, and F.Mask. This is the cost-effective visible-art default.`
    : `<strong>Visible installed face: Back.</strong> Artwork will be routed to B.SilkS, B.Cu, and B.Mask. Confirm this face remains visible after installation before ordering.`;
}

function selectArtSide(side) {
  if (!ART_SIDES[side]) return;
  state.artSide = side;
  state.layer = ART_SIDES[side].visibleLayer;
  state.uploadedDefaultLayer = ART_SIDES[side].visibleLayer;
  state.uploadedDarkLayer = `${ART_SIDES[side].prefix}.Mask`;
  state.artLayerMap = Object.fromEntries(Object.entries(state.artLayerMap).map(([color, mapping]) => [
    color,
    TARGET_REFERENCE_LAYERS.includes(mapping) ? layerForArtSide(mapping, side) : mapping,
  ]));
  ui.artSide.value = side;
  ui.uploadedDefaultLayer.value = state.uploadedDefaultLayer;
  ui.uploadedDarkLayer.value = state.uploadedDarkLayer;
  applyActiveLayerSettings();
  reconvertUploadedArtwork();
  renderOrientationStatus();
  renderColorMappings();
  render();
}

async function loadSystemStatus() {
  if (!ui.systemStatus) return null;
  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    runtime.systemStatus = payload;
    renderSystemStatus(payload);
    updateCommandSurfaces();
    return payload;
  } catch (error) {
    runtime.systemStatus = null;
    ui.systemStatus.innerHTML = `<div><strong>Server</strong> <span class="blocked">missing</span><br>${error.message}</div>`;
    return null;
  }
}

async function handleArtworkFile(file) {
  const text = await file.text();
  uploadedArtworkSource = { text, name: file.name };
  state.artLayerMap = initialColorLayerMap(analyzeArtworkSvg(text));
  uploadedArtwork = routeArtworkToSelectedSide(convertArtworkSvg(text, file.name, {
    supplier: state.supplier,
    paletteAction: state.paletteAction,
    defaultLayer: state.uploadedDefaultLayer,
    darkLayer: state.uploadedDarkLayer,
    colorLayerMap: state.artLayerMap,
  }));
  uploadedArtwork.analysis = analyzeArtworkSvg(text);
  setPlacementFromSource(uploadedArtwork.svg);
  state.reference = false;
  state.supplier = uploadedArtwork.supplier;
  ui.supplier.value = uploadedArtwork.supplier;
  renderArtStatus();
  renderColorMappings();
  render();
  setActivePane("svg");
  ui.status.textContent = `converted ${file.name}`;
}

function reconvertUploadedArtwork() {
  if (!uploadedArtworkSource) return;
  uploadedArtwork = routeArtworkToSelectedSide(convertArtworkSvg(uploadedArtworkSource.text, uploadedArtworkSource.name, {
    supplier: state.supplier,
    paletteAction: state.paletteAction,
    defaultLayer: state.uploadedDefaultLayer,
    darkLayer: state.uploadedDarkLayer,
    colorLayerMap: state.artLayerMap,
  }));
  uploadedArtwork.analysis = analyzeArtworkSvg(uploadedArtworkSource.text);
  if (state.supplier === "auto") {
    ui.supplier.value = uploadedArtwork.supplier;
  }
  renderArtStatus();
  renderColorMappings();
}

async function loadReferencePreset() {
  if (!(await ensureMaskLoaded())) {
    throw new Error("Pickguard mask is unavailable; cannot load reference preset");
  }
  state.layerSettings = cloneLayerSettings();
  state.artSide = "front";
  state.layer = "F.SilkS";
  state.uploadedDefaultLayer = "F.SilkS";
  state.uploadedDarkLayer = "F.Mask";
  state.width = mask ? Number(mask.viewBox.width.toFixed(4)) : 160;
  state.height = mask ? Number(mask.viewBox.height.toFixed(4)) : 100;
  state.artX = 0;
  state.artY = 0;
  state.artWidth = state.width;
  state.artHeight = state.height;
  state.tileStepX = state.artWidth;
  state.tileStepY = state.artHeight;
  state.clipToMask = true;
  state.fitArtToBoard = false;
  state.tileArtwork = false;
  state.basicBackSide = false;
  state.mirror = false;
  state.mirrorY = false;
  state.reference = true;
  uploadedArtwork = null;
  uploadedArtworkSource = null;
  renderArtStatus();

  ui.width.value = String(state.width);
  ui.height.value = String(state.height);
  ui.artSide.value = state.artSide;
  ui.uploadedDefaultLayer.value = state.uploadedDefaultLayer;
  ui.uploadedDarkLayer.value = state.uploadedDarkLayer;
  syncPlacementInputs();
  ui.clipToMask.checked = state.clipToMask;
  ui.basicBackSide.checked = state.basicBackSide;
  ui.mirror.checked = state.mirror;
  ui.mirrorY.checked = state.mirrorY;
  applyActiveLayerSettings();
  render();
}

function downloadSvg() {
  const svg = currentBoardSpaceArtworkSvg({ includePresentation: false });
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `stratopcb-${state.layer.toLowerCase().replace(/\./g, "-")}-${state.mode}.svg`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 250);
}

async function exportFabricationBundle() {
  if (!(await ensureMaskLoaded())) {
    throw new Error("Pickguard mask is unavailable; cannot export fabrication bundle");
  }
  const svg = currentBoardSpaceArtworkSvg({ includePresentation: false });
  ui.status.textContent = "exporting fabrication bundle...";
  const response = await fetch("/api/import-svg-art", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      svg,
      routeByColor: true,
      preset: {
        ...state,
        placement: placementFor(state),
        mask: mask ? { name: mask.name, viewBox: mask.viewBox } : null,
      },
    }),
  });
  const payload = await response.json();
  if (!response.ok || !payload.success) {
    throw new Error(payload.message || `Export failed with HTTP ${response.status}`);
  }
  ui.status.textContent = "fabrication bundle regenerated";
  const viewerUrl = `./gerber-3d.html?embedded=1&manifest=${encodeURIComponent(payload.manifest)}&v=${Date.now()}`;
  if (ui.gerberViewer) {
    ui.gerberViewer.src = viewerUrl;
  } else {
    window.open(viewerUrl, "_blank", "noopener");
  }
  loadSystemStatus();
  setActivePane("viewer");
}

async function updateFabricationPreview() {
  if (!(await ensureMaskLoaded())) {
    throw new Error("Pickguard mask is unavailable; cannot update PCB layers");
  }
  const svg = currentBoardSpaceArtworkSvg({ includePresentation: false });
  ui.status.textContent = "updating routed PCB...";
  const response = await fetch("/api/import-svg-art", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      svg,
      routeByColor: true,
      preset: {
        ...state,
        placement: placementFor(state),
        mask: mask ? { name: mask.name, viewBox: mask.viewBox } : null,
      },
    }),
  });
  const payload = await response.json();
  if (!response.ok || !payload.success) {
    throw new Error(payload.message || `Update failed with HTTP ${response.status}`);
  }
  ui.status.textContent = "PCB render updated";
  const viewerUrl = `./gerber-3d.html?embedded=1&manifest=${encodeURIComponent(payload.manifest)}&v=${Date.now()}`;
  if (ui.gerberViewer) {
    ui.gerberViewer.src = viewerUrl;
  } else {
    window.open(viewerUrl, "_blank", "noopener");
  }
  loadSystemStatus();
  setActivePane("viewer");
}

async function previewPcbLayers() {
  await updateFabricationPreview();
}

async function packageFabrication(vendor) {
  await updateFabricationPreview();
  ui.status.textContent = `packaging ${vendor} bundle...`;
  const response = await fetch("/api/package-fabrication", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vendor }),
  });
  if (!response.ok) {
    let message = `Package failed with HTTP ${response.status}`;
    try {
      const payload = await response.json();
      message = payload.message || message;
    } catch {
      // ZIP endpoints only return JSON for failures.
    }
    throw new Error(message);
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `stratocaster-pickguard-${vendor}.zip`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 250);
  ui.status.textContent = `${vendor} bundle downloaded`;
}

function selectedVendor(fallback = "jlcpcb") {
  if (state.supplier && state.supplier !== "auto") return state.supplier;
  if (uploadedArtwork?.supplier) return uploadedArtwork.supplier;
  return fallback;
}

/**
 * The command registry is the only place that defines user actions. Menus,
 * palettes, keyboard shortcuts, and command search are projections of this
 * list and never own separate implementation callbacks.
 */
const COMMANDS = [
  { id: "file.loadReference", label: "Load reference preset", menu: ["File", "Document"], shortcut: "⌘R", run: () => loadReferencePreset() },
  { id: "file.importMask", label: "Import board mask…", menu: ["File", "Import"], shortcut: "⌘⇧M", run: () => ui.maskFile.click() },
  { id: "file.importArtwork", label: "Import artwork…", menu: ["File", "Import"], shortcut: "⌘O", run: () => ui.artFile.click() },
  { id: "file.downloadSvg", label: "Export SVG…", menu: ["File", "Export"], shortcut: "⌘S", run: downloadSvg },
  { id: "edit.copyPreset", label: "Copy preset JSON", menu: ["Edit", "Clipboard"], shortcut: "⌘⇧C", run: copyPreset },
  { id: "view.svg", label: "Show 2D SVG", menu: ["View", "Workspace"], shortcut: "⌘1", checked: () => document.body.dataset.activePane === "svg", run: () => setActivePane("svg") },
  { id: "view.gerber", label: "Show 3D Gerber", menu: ["View", "Workspace"], shortcut: "⌘2", checked: () => document.body.dataset.activePane === "viewer", run: () => setActivePane("viewer") },
  { id: "view.preset", label: "Show preset JSON", menu: ["View", "Workspace"], shortcut: "⌘3", checked: () => document.body.dataset.activePane === "preset", run: () => setActivePane("preset") },
  { id: "board.selectArtSide", label: "Select installed artwork face", menu: null, checked: (args) => state.artSide === args.side, run: ({ side }) => selectArtSide(side || ui.artSide.value) },
  { id: "board.selectFrontFace", label: "Artwork on Front (F.* layers)", menu: ["Board", "Orientation"], shortcut: "⌘⇧F", checked: () => state.artSide === "front", run: () => selectArtSide("front") },
  { id: "board.selectBackFace", label: "Artwork on Back (B.* layers)", menu: ["Board", "Orientation"], shortcut: "⌘⇧B", checked: () => state.artSide === "back", run: () => selectArtSide("back") },
  { id: "board.selectLayer", label: "Select PCB layer", menu: ["Board", "Layers"], palette: "layers", checked: (args) => state.layer === args.layer, run: ({ layer }) => selectLayer(layer) },
  { id: "board.updatePreview", label: "Update PCB preview", menu: ["Board", "Preview"], shortcut: "⌘U", available: () => Boolean(mask), run: updateFabricationPreview },
  { id: "inspect.validate", label: "Validate artwork and refresh Gerbers", menu: ["Inspect", "Validation"], shortcut: "⌘⇧V", available: () => Boolean(mask), run: updateFabricationPreview },
  { id: "inspect.preview", label: "Inspect current artwork", menu: ["Inspect", "Preview"], shortcut: "⌘I", run: () => setActivePane("svg") },
  { id: "fabricate.rebuild", label: "Rebuild fabrication bundle", menu: ["Fabricate", "Build"], shortcut: "⌘B", available: () => Boolean(mask), run: exportFabricationBundle },
  { id: "fabricate.packageJlcpcb", label: "Package for JLCPCB", menu: ["Fabricate", "Output"], available: () => Boolean(mask), run: () => packageFabrication("jlcpcb") },
  { id: "fabricate.packagePcbway", label: "Package for PCBWay", menu: ["Fabricate", "Output"], available: () => Boolean(mask), run: () => packageFabrication("pcbway") },
  { id: "fabricate.packagePcbwayUv", label: "Package for PCBWay UV", menu: ["Fabricate", "Output"], available: () => Boolean(mask), run: () => packageFabrication("pcbway_uv") },
  { id: "fabricate.packageOshpark", label: "Package for OSHPark", menu: ["Fabricate", "Output"], available: () => Boolean(mask), run: () => packageFabrication("oshpark") },
  { id: "window.focusLayers", label: "Show layer list", menu: ["Window", "Palettes"], shortcut: "⌘L", run: () => focusWorkspacePanel("#layerProperties") },
  { id: "window.focusPlacement", label: "Show placement properties", menu: ["Window", "Palettes"], run: () => focusWorkspacePanel("#placementProperties") },
  { id: "window.focusMaterials", label: "Show materials properties", menu: ["Window", "Palettes"], run: () => focusWorkspacePanel("#materialsProperties") },
  { id: "window.focusGenerator", label: "Show trace generator", menu: ["Window", "Palettes"], run: () => focusWorkspacePanel("#generatorProperties") },
  { id: "window.togglePalettes", label: "Show or hide palettes", menu: ["Window", "Palettes"], shortcut: "⌘\\", checked: () => !document.body.classList.contains("palettes-hidden"), run: () => document.body.classList.toggle("palettes-hidden") },
  { id: "special.commandSearch", label: "Command search…", menu: ["Special", "Commands"], shortcut: "⌘K", run: openCommandPalette },
  { id: "help.shortcuts", label: "Keyboard shortcuts", menu: ["Help", "Reference"], shortcut: "?", run: () => openCommandPalette("shortcut") },
];

const commandById = new Map(COMMANDS.map((command) => [command.id, command]));

function selectLayer(layer) {
  if (!TARGET_REFERENCE_LAYERS.includes(layer)) return;
  persistActiveLayerSettingsFromUi();
  state.layer = layer;
  applyActiveLayerSettings();
  render();
}

function focusWorkspacePanel(selector) {
  const panel = document.querySelector(selector);
  if (!panel) return;
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
  panel.classList.add("is-focused");
  window.setTimeout(() => panel.classList.remove("is-focused"), 900);
}

function commandAvailable(command, args = {}) {
  return command.available ? command.available(args) : true;
}

function commandChecked(command, args = {}) {
  return command.checked ? command.checked(args) : false;
}

async function runCommand(id, args = {}) {
  const command = commandById.get(id);
  if (!command || !commandAvailable(command, args)) return;
  closeMenus();
  if (ui.commandPalette?.open) ui.commandPalette.close();
  try {
    await command.run(args);
  } catch (error) {
    ui.status.textContent = error.message;
  } finally {
    updateCommandSurfaces();
  }
}

function closeMenus() {
  document.querySelectorAll(".menu-group.is-open").forEach((menu) => menu.classList.remove("is-open"));
  document.querySelectorAll(".menu-trigger[aria-expanded='true']").forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
}

function renderMenubar() {
  const menuOrder = ["File", "Edit", "View", "Board", "Inspect", "Fabricate", "Window", "Special", "Help"];
  ui.menubar.innerHTML = menuOrder
    .map((menuName) => {
      const menuCommands = COMMANDS.filter((command) => command.menu?.[0] === menuName);
      if (!menuCommands.length) return "";
      let previousGroup = "";
      const items = menuCommands.map((command) => {
        const group = command.menu[1];
        const heading = group !== previousGroup ? `<div class="menu-section">${group}</div>` : "";
        previousGroup = group;
        return `${heading}<button type="button" class="menu-item" data-command="${command.id}" ${command.available ? "" : ""}><span class="menu-item-check"></span><span>${command.label}</span><span class="menu-item-shortcut">${command.shortcut || ""}</span></button>`;
      }).join("");
      return `<div class="menu-group"><button type="button" class="menu-trigger" aria-expanded="false">${menuName}</button><div class="menu-popup">${items}</div></div>`;
    })
    .join("");
}

function updateCommandSurfaces() {
  if (!ui.menubar) return;
  document.querySelectorAll("[data-command]").forEach((element) => {
    const command = commandById.get(element.dataset.command);
    if (!command) return;
    let args = {};
    try { args = element.dataset.commandArgs ? JSON.parse(element.dataset.commandArgs) : {}; } catch { args = {}; }
    const available = commandAvailable(command, args);
    if (element instanceof HTMLButtonElement) element.disabled = !available;
    const checked = commandChecked(command, args);
    element.setAttribute("aria-checked", String(checked));
    element.classList.toggle("is-checked", checked);
    const indicator = element.querySelector(".menu-item-check");
    if (indicator) indicator.textContent = checked ? "✓" : "";
  });
}

function renderCommandResults(query = "") {
  const needle = query.trim().toLowerCase();
  const matches = COMMANDS.filter((command) => `${command.label} ${command.id} ${command.shortcut || ""}`.toLowerCase().includes(needle));
  ui.commandResults.innerHTML = matches.map((command) => `<button type="button" class="command-result" data-command="${command.id}" ${commandAvailable(command) ? "" : "disabled"}><span><strong>${command.label}</strong><span>${(command.menu || ["Board", "Orientation control"]).join(" › ")} · ${command.id}</span></span><kbd>${command.shortcut || ""}</kbd></button>`).join("") || "<p class=\"empty-command-results\">No commands match.</p>";
}

function openCommandPalette(query = "") {
  renderCommandResults(query === "shortcut" ? "" : query);
  if (!ui.commandPalette.open) ui.commandPalette.showModal();
  ui.commandSearch.value = query === "shortcut" ? "" : query;
  ui.commandSearch.focus();
}

async function copyPreset() {
  const payload = JSON.stringify(
    {
      ...state,
      uploadedArtwork: uploadedArtwork
        ? {
            name: uploadedArtwork.name,
            supplier: uploadedArtwork.supplier,
            backgroundColor: uploadedArtwork.backgroundColor,
            defaultLayer: uploadedArtwork.defaultLayer,
            darkLayer: uploadedArtwork.darkLayer,
            counts: uploadedArtwork.counts,
            families: uploadedArtwork.families,
          }
        : null,
      mask: mask ? { name: mask.name, viewBox: mask.viewBox } : null,
    },
    null,
    2,
  );
  await navigator.clipboard.writeText(payload);
  ui.status.textContent = "preset copied";
}

function bindUI() {
  const ids = [
    "layer",
    "mode",
    "motif",
    "seed",
    "tileSize",
    "density",
    "strokeWidth",
    "jitter",
    "rotation",
    "width",
    "height",
    "artX",
    "artY",
    "artWidth",
    "artHeight",
    "tileStepX",
    "tileStepY",
    "foreground",
    "background",
    "clipToMask",
    "fitArtToBoard",
    "tileArtwork",
    "basicBackSide",
    "mirror",
    "mirrorY",
    "maskFile",
    "artFile",
    "supplier",
    "paletteAction",
    "uploadedDefaultLayer",
    "uploadedDarkLayer",
    "artSide",
  ];
  for (const id of ids) {
    ui[id] = $(id);
  }
  ui.seedReadout = $("seedReadout");
  ui.tileSizeReadout = $("tileSizeReadout");
  ui.densityReadout = $("densityReadout");
  ui.strokeWidthReadout = $("strokeWidthReadout");
  ui.jitterReadout = $("jitterReadout");
  ui.rotationReadout = $("rotationReadout");
  ui.preview = $("preview");
  ui.status = $("status");
  ui.systemStatus = $("systemStatus");
  ui.artStatus = $("artStatus");
  ui.colorMappings = $("colorMappings");
  ui.orientationStatus = $("orientationStatus");
  ui.presetJson = $("presetJson");
  ui.downloadSvg = $("downloadSvg");
  ui.exportFabrication = $("exportFabrication");
  ui.previewPcbLayers = $("previewPcbLayers");
  ui.previewSvg = $("previewSvg");
  ui.loadReference = $("loadReference");
  ui.packageJlcpcb = $("packageJlcpcb");
  ui.packageJlcpcbAlt = $("packageJlcpcbAlt");
  ui.packagePcbway = $("packagePcbway");
  ui.packagePcbwayAlt = $("packagePcbwayAlt");
  ui.packagePcbwayUv = $("packagePcbwayUv");
  ui.packagePcbwayUvAlt = $("packagePcbwayUvAlt");
  ui.packageOshpark = $("packageOshpark");
  ui.packageOshparkAlt = $("packageOshparkAlt");
  ui.copyJson = $("copyJson");
  ui.gerberViewer = $("gerberViewer");
  ui.menubar = $("menubar");
  ui.commandPalette = $("commandPalette");
  ui.commandSearch = $("commandSearch");
  ui.commandResults = $("commandResults");
  ui.layerPalettes = Array.from(document.querySelectorAll("[data-layer-palette]"));

  ui.layer.addEventListener("change", () => {
    persistActiveLayerSettingsFromUi();
    state.layer = ui.layer.value;
    applyActiveLayerSettings();
    render();
  });

  ui.artSide.addEventListener("change", () => {
    runCommand("board.selectArtSide", { side: ui.artSide.value });
  });

  for (const id of [
    "mode",
    "motif",
    "width",
    "height",
    "artX",
    "artY",
    "artWidth",
    "artHeight",
    "tileStepX",
    "tileStepY",
    "clipToMask",
    "fitArtToBoard",
    "tileArtwork",
    "basicBackSide",
    "mirror",
    "mirrorY",
  ]) {
    ui[id].addEventListener("input", render);
    ui[id].addEventListener("change", render);
  }

  for (const id of ["supplier", "paletteAction", "uploadedDefaultLayer", "uploadedDarkLayer"]) {
    ui[id].addEventListener("change", () => {
      state[id] = ui[id].value;
      if (uploadedArtwork && id === "supplier" && state.supplier !== "auto") {
        uploadedArtwork.supplier = state.supplier;
      }
      if (id !== "supplier" || state.supplier === "auto") {
        reconvertUploadedArtwork();
      }
      renderArtStatus();
      render();
    });
  }

  bindRangeOutput(ui.seed, ui.seedReadout, (v) => String(v));
  bindRangeOutput(ui.tileSize, ui.tileSizeReadout, (v) => `${v} mm`);
  bindRangeOutput(ui.density, ui.densityReadout, (v) => v.toFixed(2));
  bindRangeOutput(ui.strokeWidth, ui.strokeWidthReadout, (v) => `${v.toFixed(2)} mm`);
  bindRangeOutput(ui.jitter, ui.jitterReadout, (v) => v.toFixed(2));
  bindRangeOutput(ui.rotation, ui.rotationReadout, (v) => `${v} deg`);

  for (const id of ["foreground", "background"]) {
    ui[id].addEventListener("input", () => {
      ui[id].dataset.custom = "1";
      render();
    });
  }

  ui.maskFile.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      await handleMaskFile(file);
    } catch (error) {
      ui.status.textContent = error.message;
    }
  });

  ui.artFile.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      await handleArtworkFile(file);
    } catch (error) {
      ui.status.textContent = error.message;
    }
  });

  renderMenubar();
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".menu-trigger");
    if (trigger) {
      const group = trigger.closest(".menu-group");
      const willOpen = !group.classList.contains("is-open");
      closeMenus();
      group.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      return;
    }
    const target = event.target.closest("[data-command]");
    if (target && !["INPUT", "SELECT"].includes(event.target.tagName)) {
      event.preventDefault();
      let args = {};
      try { args = target.dataset.commandArgs ? JSON.parse(target.dataset.commandArgs) : {}; } catch { args = {}; }
      runCommand(target.dataset.command, args);
      return;
    }
    closeMenus();
  });
  ui.commandSearch.addEventListener("input", () => renderCommandResults(ui.commandSearch.value));
  ui.colorMappings.addEventListener("change", (event) => {
    const select = event.target.closest("[data-art-color]");
    if (!select) return;
    state.artLayerMap[select.dataset.artColor] = select.value;
    reconvertUploadedArtwork();
    render();
    setActivePane("svg");
  });
  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const command = event.metaKey || event.ctrlKey;
    const shortcuts = {
      "r": "file.loadReference", "o": "file.importArtwork", "s": "file.downloadSvg",
      "u": "board.updatePreview", "b": "fabricate.rebuild", "i": "inspect.preview",
      "1": "view.svg", "2": "view.gerber", "3": "view.preset", "k": "special.commandSearch",
    };
    const id = command && event.shiftKey && key === "f" ? "board.selectFrontFace"
      : command && event.shiftKey && key === "b" ? "board.selectBackFace"
      : command ? shortcuts[key]
      : key === "v" ? "view.svg"
      : key === "g" ? "view.gerber"
      : event.key === "?" ? "help.shortcuts" : null;
    if (!id || (event.target instanceof HTMLInputElement && !command)) return;
    event.preventDefault();
    runCommand(id);
  });
  updateCommandSurfaces();
}

function enableDropZone() {
  document.body.addEventListener("dragover", (event) => {
    event.preventDefault();
  });
  document.body.addEventListener("drop", async (event) => {
    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (!file || !file.name.toLowerCase().endsWith(".svg")) return;
    try {
      await handleArtworkFile(file);
    } catch (error) {
      ui.status.textContent = error.message;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setActivePane("viewer");
  bindUI();
  enableDropZone();
  const statusPromise = loadSystemStatus();
  loadReferencePreset()
    .then(async () => {
      const serverStatus = await statusPromise;
      if (serverStatus?.capabilities?.boardAvailable) {
        await updateFabricationPreview();
      } else {
        setActivePane("svg");
      }
    })
    .catch((error) => {
      ui.status.textContent = error.message;
      render();
    });
});
