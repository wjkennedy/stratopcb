import {
  DefaultLaminar,
  assemblyPCBToThreeJS,
  defaultColor,
  identifyLayers,
  NewRenderByElement,
  parse,
  plot,
  renderThree,
  SIDE_BOTTOM,
  TYPE_COPPER,
  TYPE_DRILL,
  TYPE_OUTLINE,
  TYPE_SILKSCREEN,
  TYPE_SOLDERMASK,
} from "/webgerber/index.es.mjs";

const $ = (id) => document.getElementById(id);
const viewerQuery = new URLSearchParams(window.location.search);
const manifestFromQuery = viewerQuery.get("manifest");

if (viewerQuery.get("embedded") === "1") {
  document.body.classList.add("is-embedded");
}

const ui = {
  status: $("status"),
  manifestPath: $("manifestPath"),
  loadBundle: $("loadBundle"),
  refreshBundle: $("refreshBundle"),
  downloadJlcpcb: $("downloadJlcpcb"),
  downloadPcbway: $("downloadPcbway"),
  maskColorPreset: $("maskColorPreset"),
  showTopSilk: $("showTopSilk"),
  showBtmSilk: $("showBtmSilk"),
  showTopMask: $("showTopMask"),
  showTopCopper: $("showTopCopper"),
  showBtmCopper: $("showBtmCopper"),
  showBtmMask: $("showBtmMask"),
  showOutline: $("showOutline"),
  showDrill: $("showDrill"),
  fileList: $("fileList"),
  totalThickness: $("totalThickness"),
  oilThickness: $("oilThickness"),
  copperThickness: $("copperThickness"),
  maskThickness: $("maskThickness"),
  silkscreenThickness: $("silkscreenThickness"),
  autoReload: $("autoReload"),
  showAxes: $("showAxes"),
  resetThickness: $("resetThickness"),
  fitView: $("fitView"),
  stage: $("stage"),
  menubar: $("menubar"),
  commandPalette: $("commandPalette"),
  commandSearch: $("commandSearch"),
  commandResults: $("commandResults"),
};

const defaultThickness = {
  ...DefaultLaminar,
};

const SUPPORTED_BUNDLE_FILE = /\.(gbr|gtl|gbl|gto|gbo|gts|gbs|gm\d+|drl)$/i;

const state = {
  renderer: null,
  bundle: null,
  maskPreviewColor: defaultColor.SolderMask,
  axesEnabled: true,
  artSide: "front",
  thickness: { ...defaultThickness },
  fixedSceneChildren: new Set(),
  layerObjects: new Map(),
};

function readMaskPreviewColor() {
  const value = ui.maskColorPreset.value;
  const parsed = Number(value);
  state.maskPreviewColor = Number.isFinite(parsed) ? parsed : defaultColor.SolderMask;
  return state.maskPreviewColor;
}

function inferKiCadIdentity(filename, existing) {
  if (existing?.type) return existing;
  const lower = filename.toLowerCase();
  if (lower.endsWith(".drl") || lower.includes("npth") || lower.includes("pth")) {
    return { type: TYPE_DRILL, side: undefined };
  }
  if (lower.includes("edge_cuts") || /\.gm\d+$/i.test(lower)) {
    return { type: TYPE_OUTLINE, side: undefined };
  }
  if (lower.includes("f_cu") || lower.endsWith(".gtl")) {
    return { type: TYPE_COPPER, side: undefined };
  }
  if (lower.includes("b_cu") || lower.endsWith(".gbl")) {
    return { type: TYPE_COPPER, side: SIDE_BOTTOM };
  }
  if (lower.includes("f_mask") || lower.endsWith(".gts")) {
    return { type: TYPE_SOLDERMASK, side: undefined };
  }
  if (lower.includes("b_mask") || lower.endsWith(".gbs")) {
    return { type: TYPE_SOLDERMASK, side: SIDE_BOTTOM };
  }
  if (lower.includes("f_silkscreen") || lower.includes("f_silks") || lower.endsWith(".gto")) {
    return { type: TYPE_SILKSCREEN, side: undefined };
  }
  if (lower.includes("b_silkscreen") || lower.includes("b_silks") || lower.endsWith(".gbo")) {
    return { type: TYPE_SILKSCREEN, side: SIDE_BOTTOM };
  }
  return existing || { type: undefined, side: undefined };
}

function createBounds() {
  return {
    minX: Infinity,
    minY: Infinity,
    minZ: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
    maxZ: -Infinity,
  };
}

function expandBoundsWithPoint(bounds, x, y, z) {
  bounds.minX = Math.min(bounds.minX, x);
  bounds.minY = Math.min(bounds.minY, y);
  bounds.minZ = Math.min(bounds.minZ, z);
  bounds.maxX = Math.max(bounds.maxX, x);
  bounds.maxY = Math.max(bounds.maxY, y);
  bounds.maxZ = Math.max(bounds.maxZ, z);
}

function expandBoundsFromObject(bounds, object) {
  const geometry = object.geometry;
  const position = geometry?.attributes?.position;
  if (!position?.count) return;

  const elements = object.matrixWorld.elements;
  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index);
    const y = position.getY(index);
    const z = position.getZ(index);

    expandBoundsWithPoint(
      bounds,
      elements[0] * x + elements[4] * y + elements[8] * z + elements[12],
      elements[1] * x + elements[5] * y + elements[9] * z + elements[13],
      elements[2] * x + elements[6] * y + elements[10] * z + elements[14]
    );
  }
}

function collectSceneBounds(roots) {
  const bounds = createBounds();
  for (const root of roots) {
    root.traverse((object) => {
      expandBoundsFromObject(bounds, object);
    });
  }

  if (!Number.isFinite(bounds.minX) || !Number.isFinite(bounds.maxX)) {
    return null;
  }
  return bounds;
}

function recenterSceneToObjects() {
  if (!state.renderer) return null;

  const scene = state.renderer.Scene;
  scene.updateMatrixWorld(true);

  const roots = scene.children.filter((child) => !state.fixedSceneChildren.has(child));
  const bounds = collectSceneBounds(roots);
  if (!bounds) {
    return null;
  }

  const centerX = (bounds.minX + bounds.maxX) / 2;
  const centerY = (bounds.minY + bounds.maxY) / 2;

  for (const root of roots) {
    root.position.x -= centerX;
    root.position.y -= centerY;
    root.updateMatrix();
    root.updateMatrixWorld(true);
  }

  scene.updateMatrixWorld(true);
  return bounds;
}

function setStatus(text, tone = "normal") {
  ui.status.textContent = text;
  ui.status.style.background =
    tone === "error"
      ? "rgba(255, 112, 112, 0.14)"
      : tone === "ok"
        ? "rgba(125, 224, 194, 0.12)"
        : "rgba(125, 224, 194, 0.12)";
  ui.status.style.borderColor =
    tone === "error"
      ? "rgba(255, 112, 112, 0.28)"
      : tone === "ok"
        ? "rgba(125, 224, 194, 0.22)"
        : "rgba(125, 224, 194, 0.22)";
}

function readThickness() {
  state.thickness = {
    Total: Number(ui.totalThickness.value),
    Oil: Number(ui.oilThickness.value),
    Copper: Number(ui.copperThickness.value),
    SolderMask: Number(ui.maskThickness.value),
    Silkscreen: Number(ui.silkscreenThickness.value),
  };
}

function syncThicknessInputs() {
  ui.totalThickness.value = String(defaultThickness.Total);
  ui.oilThickness.value = String(defaultThickness.Oil);
  ui.copperThickness.value = String(defaultThickness.Copper);
  ui.maskThickness.value = String(defaultThickness.SolderMask);
  ui.silkscreenThickness.value = String(defaultThickness.Silkscreen);
  readThickness();
}

function createRenderer() {
  if (state.renderer) return state.renderer;
  state.axesEnabled = ui.showAxes.checked;
  state.renderer = NewRenderByElement(ui.stage, {
    AddAnimationLoop: true,
    AddAxesHelper: state.axesEnabled,
    AddOrbitControls: true,
    AddResizeListener: true,
  });
  state.fixedSceneChildren = new Set(state.renderer.Scene.children);
  return state.renderer;
}

function setLayerObject(name, object) {
  if (!object) return;
  state.layerObjects.set(name, object);
}

function applyLayerVisibility() {
  const visibility = {
    top_silk: ui.showTopSilk.checked,
    bottom_silk: ui.showBtmSilk.checked,
    top_mask: ui.showTopMask.checked,
    bottom_mask: ui.showBtmMask.checked,
    top_copper: ui.showTopCopper.checked,
    bottom_copper: ui.showBtmCopper.checked,
    outline: ui.showOutline.checked,
    drill: ui.showDrill.checked,
  };

  for (const [name, object] of state.layerObjects.entries()) {
    object.visible = object.userData?.stratoPlaceholder ? false : visibility[name] !== false;
  }
}

function ensureCompleteStackup(board) {
  if (!board.OutLine) return;
  const placeholder = () => {
    const object = board.OutLine.clone();
    object.visible = false;
    object.userData = { ...object.userData, stratoPlaceholder: true };
    return object;
  };
  for (const side of [board.Top, board.Btm]) {
    side.Copper ||= placeholder();
    side.SolderMask ||= placeholder();
    side.Silkscreen ||= placeholder();
  }
  board.Drill ||= placeholder();
}

function focusArtworkSide(side) {
  state.artSide = side === "back" ? "back" : "front";
  const front = state.artSide === "front";
  ui.showTopSilk.checked = front;
  ui.showTopMask.checked = front;
  ui.showTopCopper.checked = front;
  ui.showBtmSilk.checked = !front;
  ui.showBtmMask.checked = !front;
  ui.showBtmCopper.checked = !front;
  ui.showOutline.checked = true;
  ui.showDrill.checked = true;
}

function resetScene() {
  if (!state.renderer) return;
  const scene = state.renderer.Scene;
  for (const child of [...scene.children]) {
    if (!state.fixedSceneChildren.has(child)) {
      scene.remove(child);
    }
  }
}

function cameraFit(bounds = null) {
  if (!state.renderer) return;
  const camera = state.renderer.Camera;
  if (!camera.isPerspectiveCamera) {
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);
    return;
  }

  const sceneBounds = bounds ?? recenterSceneToObjects();
  if (!sceneBounds) {
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);
    return;
  }

  const width = sceneBounds.maxX - sceneBounds.minX;
  const height = sceneBounds.maxY - sceneBounds.minY;
  const depth = sceneBounds.maxZ - sceneBounds.minZ;
  const fitFactor = 1.25;
  const fov = (camera.fov * Math.PI) / 180;
  const aspect = camera.aspect || 1;
  const fitHeightDistance = height / (2 * Math.tan(fov / 2));
  const fitWidthDistance = width / (2 * Math.tan(fov / 2) * aspect);
  const distance = Math.max(fitHeightDistance, fitWidthDistance) * fitFactor + depth / 2;

  camera.position.set(0, 0, Math.max(distance, 5));
  camera.near = Math.max(distance / 100, 0.01);
  camera.far = Math.max(distance * 20, 100);
  camera.updateProjectionMatrix();
  camera.lookAt(0, 0, 0);
}

function colorForIdentity(identity) {
  if (!identity) return defaultColor.BaseBoard;
  if (identity.type === TYPE_COPPER) return defaultColor.Copper;
  if (identity.type === TYPE_SOLDERMASK) return state.maskPreviewColor;
  if (identity.type === TYPE_SILKSCREEN) return defaultColor.Silkscreen;
  if (identity.type === TYPE_DRILL) return defaultColor.Drill;
  if (identity.type === TYPE_OUTLINE) return defaultColor.BaseBoard;
  return defaultColor.Silkscreen;
}

function assignToBoard(board, identity, object) {
  if (!identity || !object) return;
  if (identity.type === TYPE_OUTLINE) {
    board.OutLine = object;
    return;
  }
  if (identity.type === TYPE_DRILL) {
    if (!board.Drill) {
      board.Drill = object;
    } else {
      board.Drill.add(object);
    }
    return;
  }
  if (identity.type !== TYPE_COPPER && identity.type !== TYPE_SOLDERMASK && identity.type !== TYPE_SILKSCREEN) {
    return;
  }

  const target = identity.side === SIDE_BOTTOM ? board.Btm : board.Top;
  if (identity.type === TYPE_COPPER) {
    target.Copper = object;
    return;
  }
  if (identity.type === TYPE_SOLDERMASK) {
    target.SolderMask = object;
    return;
  }
  if (identity.type === TYPE_SILKSCREEN) {
    target.Silkscreen = object;
  }
}

function renderBundle() {
  if (!state.bundle) return;

  readThickness();
  readMaskPreviewColor();
  createRenderer();
  resetScene();

  const board = {
    Top: {},
    Btm: {},
    OutLine: null,
    Drill: null,
  };
  const failures = [];

  for (const file of state.bundle.files) {
    const identity = state.bundle.identities[file];
    const text = state.bundle.contents.get(file);
    if (!text || !identity || !identity.type) continue;

    try {
      const tree = parse(text);
      const plotTree = plot(tree, identity.type === TYPE_OUTLINE);
      const object = renderThree(plotTree, colorForIdentity(identity), undefined, identity.type === TYPE_OUTLINE);
      assignToBoard(board, identity, object);
    } catch (error) {
      failures.push(`${file}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (!board.OutLine) {
    throw new Error("No outline layer was found in the fabrication bundle.");
  }

  ensureCompleteStackup(board);
  assemblyPCBToThreeJS(state.renderer.Scene, board, state.thickness, state.maskPreviewColor);
  state.layerObjects = new Map();
  setLayerObject("outline", board.OutLine);
  setLayerObject("drill", board.Drill);
  setLayerObject("top_copper", board.Top.Copper);
  setLayerObject("bottom_copper", board.Btm.Copper);
  setLayerObject("top_mask", board.Top.SolderMask);
  setLayerObject("bottom_mask", board.Btm.SolderMask);
  setLayerObject("top_silk", board.Top.Silkscreen);
  setLayerObject("bottom_silk", board.Btm.Silkscreen);
  applyLayerVisibility();
  const bounds = recenterSceneToObjects();
  cameraFit(bounds);
  setStatus(
    failures.length
      ? `loaded ${state.bundle.files.length - failures.length}/${state.bundle.files.length} files — ${state.artSide} artwork view`
      : `loaded ${state.bundle.files.length} files — ${state.artSide} artwork view`,
    failures.length ? "error" : "ok"
  );
  if (failures.length) {
    ui.fileList.textContent += `\n\nSkipped:\n${failures.join("\n")}`;
  }
  updateCommandSurfaces();
}

async function loadBundle() {
  const manifestPath = ui.manifestPath.value.trim();
  if (!manifestPath) {
    setStatus("manifest path is empty", "error");
    return;
  }

  setStatus("loading bundle...");

  const response = await fetch(manifestPath, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Unable to load manifest: ${response.status} ${response.statusText}`);
  }

  const manifest = await response.json();
  const files = (Array.isArray(manifest.files) ? manifest.files : []).filter((file) => SUPPORTED_BUNDLE_FILE.test(file));
  const baseDir = new URL(".", new URL(manifestPath, window.location.href)).toString();
  const detectedIdentities = identifyLayers(files);
  const identities = Object.fromEntries(
    files.map((file) => [file, inferKiCadIdentity(file, detectedIdentities[file])])
  );
  const contents = new Map();

  for (const file of files) {
    const fileResponse = await fetch(new URL(file, baseDir), { cache: "no-store" });
    if (!fileResponse.ok) {
      throw new Error(`Unable to load ${file}: ${fileResponse.status} ${fileResponse.statusText}`);
    }
    contents.set(file, await fileResponse.text());
  }

  state.bundle = {
    manifest,
    files,
    identities,
    contents,
  };

  focusArtworkSide(manifest.artSide);

  ui.fileList.textContent = files.length ? files.join("\n") : "No exported files were listed in the manifest.";
  renderBundle();
}

function attachParameterSync(input) {
  input.addEventListener("input", () => {
    readThickness();
    if (ui.autoReload.checked && state.bundle) {
      renderBundle();
    }
  });
}

async function downloadManufacturingBundle(vendor) {
  if (!state.bundle) {
    setStatus("load a bundle before packaging", "error");
    return;
  }

  setStatus(`building ${vendor.toUpperCase()} package...`);
  const response = await fetch("/api/package-fabrication", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ vendor }),
  });

  if (!response.ok) {
    const text = await response.text();
    let message = `Package export failed: ${response.status} ${response.statusText}`;
    try {
      const payload = text ? JSON.parse(text) : null;
      if (payload?.message) {
        message = payload.message;
      }
    } catch {
      if (text.trim()) {
        message = text;
      }
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `stratocaster-pickguard-${vendor}.zip`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setStatus(`downloaded ${vendor.toUpperCase()} package`, "ok");
}

const COMMANDS = [
  { id: "file.loadBundle", label: "Load Gerber bundle", menu: ["File", "Open"], shortcut: "⌘O", run: loadBundle },
  { id: "file.reloadBundle", label: "Reload Gerber bundle", menu: ["File", "Open"], shortcut: "⌘R", available: () => Boolean(state.bundle), run: loadBundle },
  { id: "board.rebuildScene", label: "Rebuild 3D scene", menu: ["Board", "Preview"], shortcut: "⌘B", available: () => Boolean(state.bundle), run: renderBundle },
  { id: "board.resetThickness", label: "Reset stackup thickness", menu: ["Board", "Stackup"], run: () => { syncThicknessInputs(); if (state.bundle) renderBundle(); } },
  { id: "board.maskPreview", label: "Apply solder-mask preview", menu: ["Board", "Appearance"], available: () => Boolean(state.bundle), run: () => { readMaskPreviewColor(); renderBundle(); setStatus("solder mask preview updated", "ok"); } },
  { id: "view.fit", label: "Fit 3D view", menu: ["View", "Camera"], shortcut: "F", available: () => Boolean(state.renderer), run: () => cameraFit(recenterSceneToObjects()) },
  { id: "view.layerVisibility", label: "Apply layer visibility", menu: ["View", "Layers"], palette: "layers", available: () => Boolean(state.bundle), run: applyLayerVisibility },
  { id: "view.axes", label: "Show axes on next scene", menu: ["View", "Guides"], checked: () => ui.showAxes.checked, run: () => { state.axesEnabled = ui.showAxes.checked; setStatus("axes toggle applies on the next renderer init", "ok"); } },
  { id: "inspect.loadedFiles", label: "Inspect loaded files", menu: ["Inspect", "Bundle"], shortcut: "⌘I", available: () => Boolean(state.bundle), run: () => ui.fileList.scrollIntoView({ behavior: "smooth", block: "center" }) },
  { id: "fabricate.packageJlcpcb", label: "Package for JLCPCB", menu: ["Fabricate", "Output"], available: () => Boolean(state.bundle), run: () => downloadManufacturingBundle("jlcpcb") },
  { id: "fabricate.packagePcbway", label: "Package for PCBWay", menu: ["Fabricate", "Output"], available: () => Boolean(state.bundle), run: () => downloadManufacturingBundle("pcbway") },
  { id: "window.focusProperties", label: "Focus properties palette", menu: ["Window", "Palettes"], run: () => ui.totalThickness.focus() },
  { id: "special.commandSearch", label: "Command search…", menu: ["Special", "Commands"], shortcut: "⌘K", run: openCommandPalette },
  { id: "help.shortcuts", label: "Keyboard shortcuts", menu: ["Help", "Reference"], shortcut: "?", run: openCommandPalette },
];

const commandById = new Map(COMMANDS.map((command) => [command.id, command]));

function commandAvailable(command) { return command.available ? command.available() : true; }
function commandChecked(command) { return command.checked ? command.checked() : false; }
function closeMenus() { document.querySelectorAll(".menu-group.is-open").forEach((menu) => menu.classList.remove("is-open")); document.querySelectorAll(".menu-trigger[aria-expanded='true']").forEach((trigger) => trigger.setAttribute("aria-expanded", "false")); }
async function runCommand(id) { const command = commandById.get(id); if (!command || !commandAvailable(command)) return; closeMenus(); if (ui.commandPalette.open) ui.commandPalette.close(); try { await command.run(); } catch (error) { console.error(error); setStatus(error instanceof Error ? error.message : String(error), "error"); } finally { updateCommandSurfaces(); } }
function renderMenubar() { const order = ["File", "Edit", "View", "Board", "Inspect", "Fabricate", "Window", "Special", "Help"]; ui.menubar.innerHTML = order.map((menuName) => { const commands = COMMANDS.filter((command) => command.menu[0] === menuName); if (!commands.length) return ""; let lastGroup = ""; const items = commands.map((command) => { const heading = command.menu[1] !== lastGroup ? `<div class="menu-section">${command.menu[1]}</div>` : ""; lastGroup = command.menu[1]; return `${heading}<button type="button" class="menu-item" data-command="${command.id}"><span class="menu-item-check"></span><span>${command.label}</span><span class="menu-item-shortcut">${command.shortcut || ""}</span></button>`; }).join(""); return `<div class="menu-group"><button type="button" class="menu-trigger" aria-expanded="false">${menuName}</button><div class="menu-popup">${items}</div></div>`; }).join(""); }
function updateCommandSurfaces() { document.querySelectorAll("[data-command]").forEach((element) => { const command = commandById.get(element.dataset.command); if (!command) return; const available = commandAvailable(command); const checked = commandChecked(command); if (element instanceof HTMLButtonElement) element.disabled = !available; element.setAttribute("aria-checked", String(checked)); element.classList.toggle("is-checked", checked); const marker = element.querySelector(".menu-item-check"); if (marker) marker.textContent = checked ? "✓" : ""; }); }
function renderCommandResults(query = "") { const needle = query.trim().toLowerCase(); const matches = COMMANDS.filter((command) => `${command.label} ${command.id} ${command.shortcut || ""}`.toLowerCase().includes(needle)); ui.commandResults.innerHTML = matches.map((command) => `<button type="button" class="command-result" data-command="${command.id}" ${commandAvailable(command) ? "" : "disabled"}><span><strong>${command.label}</strong><span>${command.menu.join(" › ")} · ${command.id}</span></span><kbd>${command.shortcut || ""}</kbd></button>`).join("") || "<p>No commands match.</p>"; }
function openCommandPalette() { renderCommandResults(); if (!ui.commandPalette.open) ui.commandPalette.showModal(); ui.commandSearch.value = ""; ui.commandSearch.focus(); }

syncThicknessInputs();
renderMenubar();
document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".menu-trigger");
  if (trigger) { const group = trigger.closest(".menu-group"); const open = !group.classList.contains("is-open"); closeMenus(); group.classList.toggle("is-open", open); trigger.setAttribute("aria-expanded", String(open)); return; }
  const target = event.target.closest("[data-command]");
  if (target && !["INPUT", "SELECT"].includes(target.tagName)) { event.preventDefault(); runCommand(target.dataset.command); return; }
  closeMenus();
});
document.addEventListener("change", (event) => { const target = event.target.closest("[data-command]"); if (target) runCommand(target.dataset.command); });
ui.commandSearch.addEventListener("input", () => renderCommandResults(ui.commandSearch.value));
document.addEventListener("keydown", (event) => { const command = event.metaKey || event.ctrlKey; const shortcuts = { o: "file.loadBundle", r: "file.reloadBundle", b: "board.rebuildScene", i: "inspect.loadedFiles", k: "special.commandSearch" }; const id = command ? shortcuts[event.key.toLowerCase()] : event.key === "F" ? "view.fit" : event.key === "?" ? "help.shortcuts" : null; if (!id || (event.target instanceof HTMLInputElement && !command)) return; event.preventDefault(); runCommand(id); });
updateCommandSurfaces();

attachParameterSync(ui.totalThickness);
attachParameterSync(ui.oilThickness);
attachParameterSync(ui.copperThickness);
attachParameterSync(ui.maskThickness);
attachParameterSync(ui.silkscreenThickness);

setStatus("ready");

if (manifestFromQuery) {
  ui.manifestPath.value = manifestFromQuery;
  loadBundle().catch((error) => {
    console.error(error);
    setStatus(error instanceof Error ? error.message : String(error), "error");
  });
}
