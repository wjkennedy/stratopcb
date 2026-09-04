# StratoPCB — User Guide
Version 1.0 • July 20 2026

## 1. Introduction
StratoPCB is a web‑based editor that combines vector art tools with PCB‑grade layout and WebGerber export. It lets guitar builders create custom pickguards on FR‑4 or specialty substrates, complete with artistic copper, soldermask, and silkscreen layers. The guide assumes basic knowledge of PCB fabrication but walks through every major feature so you can go from concept to fab‑ready bundle in minutes.

### StratoPCB: artwork that is designed for the board that will be made

StratoPCB is a practical workspace for turning a PCB into a designed physical object—not just an electronic circuit.

It brings together artwork placement, PCB‑layer routing, Gerber inspection, and fabrication packaging in one workflow. The result is a clearer path from an idea or illustration to a board a manufacturer can actually produce.

#### Why this matters

Decorative and product‑facing PCBs often sit between disciplines. A designer may think in color, composition, and the visible face of an object. A PCB manufacturer works from copper, solder mask, silkscreen, drill, and outline layers. When those two views are disconnected, it is easy to put artwork on the wrong side, pay for an unseen treatment, or discover a manufacturing issue after files have been sent out.

StratoPCB makes those decisions visible before production.

#### What StratoPCB introduces

- An artwork workspace for placing SVG art on a board‑shaped canvas.
- An explicit **installed face** choice: visible artwork can be routed to the front (`F.*`) or back (`B.*`) PCB layers intentionally.
- Layer‑aware treatment of decorative copper, solder mask, and silkscreen rather than a generic image export.
- A 3‑D Gerber viewer that focuses on the selected visible face, while retaining board outline and drill information for inspection.
- Fabrication‑ready bundles for services such as JLCPCB and PCBWay.
- One command‑oriented interface: menus, palettes, keyboard shortcuts, and command search all invoke the same actions.

#### The core value

StratoPCB reduces the gap between “this looks right on screen” and “this is right for the board.”

It helps people answer the questions that affect both appearance and cost:

- Which face will actually be visible after installation?
- Which PCB layers will create the intended visual effect?
- Is the artwork readable from the intended side?
- Are the outline, holes, art, and Gerbers aligned before ordering?
- Are we paying for a process on a side no one will see?

For a musician, maker, or product owner, this means more confidence that a custom pickguard or art board will look intentional when installed. For a fabricator or technical collaborator, it means the creative intent arrives as inspectable manufacturing data rather than an ambiguous image attachment.

#### Who it is for

StratoPCB is useful to people who are curious about custom hardware as well as people ready to manufacture it:

- makers creating one‑off boards, panels, instruments, and enclosures;
- artists exploring solder mask, copper, and silkscreen as physical media;
- product teams that need a shared visual and fabrication review step;
- fabrication partners who need clear Gerbers, drills, and layer intent;
- anyone who wants to understand how a graphic becomes a manufactured PCB.

#### A more understandable manufacturing workflow

The goal is not to hide PCB complexity. It is to organize that complexity around decisions people can understand: choose the visible face, place the art, inspect the result, and produce the bundle.

That makes the workflow easier to learn, easier to review, and less likely to waste material or manufacturing effort. StratoPCB treats the PCB as both an engineered object and a visible surface—because, in many products, it is both.

### Technical positioning & deployment expectations

StratoPCB integrates tightly with **KiCAD 7+** and **MCP Server 1.4+**. It runs as a desktop application that spawns a local web interface and connects to the MCP backend on `http://localhost:8090`. Because of this dependency chain, StratoPCB **cannot be hosted as a pure SaaS application**; all rendering, Gerber generation, and export operations occur on your own machine.

* **KiCAD** provides the PCB data model, CAM rules, and 3‑D libraries.  
* **MCP Server** handles WebGerber compilation, 3‑D rasterization, and vendor‑specific layer mapping.

Ensure both components are installed and running before launching StratoPCB.

---

## 2. Requirements
* KiCAD 7.0 or newer installed locally  
* MCP Server 1.4+ running on localhost (port 8090)  
* Chrome, Firefox, or Edge (latest two releases)
* WebGL 2.0 capable GPU for 3‑D preview
* Broadband connection for file uploads up to 50 MB

## 3. Getting Started
1. Launch **StratoPCB** (self‑hosted preview or URL TBD) and sign in with Google or GitHub.
2. Click **New Design**. Choose a template:
   * Stratocaster
   * Telecaster
   * Les Paul
   * Acoustic (OM & Dreadnought)
   * Blank custom outline (import DXF)
3. Name your project and select default stackup (FR‑4 2‑layer).

## 4. Workspace Tour
| Area | Purpose |
|------|---------|
| **Layer List** (left) | Toggle copper, soldermask, silkscreen visibility and lock layers |
| **Toolbar** (top) | Select, draw trace, fill, import SVG, text, pan, zoom |
| **Properties Panel** (right) | Context‑sensitive settings (trace width, soldermask color, UV ink options) |
| **Canvas** (center) | 2‑D editing view. Use scroll wheel to zoom, middle‑drag to pan |
| **3‑D Preview** (tab) | Real‑time path‑traced render with material colors and UV effects |

### Keyboard Shortcuts
* **V** – Select tool  
* **T** – Trace tool  
* **G** – Toggle 3‑D preview  
* **Ctrl + S** – Save draft

## 5. Importing and Positioning Artwork
1. Click **Import → SVG** and select your file. Multiple SVGs allowed.
2. Use bounding box handles to resize or rotate. Numeric fields in the Properties panel allow precise placement.
3. Snap controls: **Grid (1 mm)**, **Center**, **Edge Align**, and **Pickup Avoid** help keep art clear of screw holes and pickups.
4. Combine multiple SVGs by grouping (Ctrl + G).

## 6. Procedural Trace Generator
The **Trace Generator** quickly fills regions with decorative copper lines:
1. Select an enclosed shape or the whole outline.
2. Choose **Trace Style** (Parallel, Radial, Maze, Random Walk).
3. Set parameters:
   * Min/Max width (0.15–1.0 mm)
   * Clearance (≥0.15 mm recommended for fab)
   * Copper pour island removal threshold
4. Click **Generate**. Traces appear on the **Copper Top** layer and respect keep‑out zones.

## 7. Stackup and Material Options
* **Substrate**: FR‑4 (default), Aluminum‑backed, Rogers 4003, Bamboo laminate.
* **Layer Count**: 2 or 4. Four‑layer required for integrated electronics.
* **Soldermask**: Standard (green, black, red, blue) or specialty (matte, neon, UV‑reactive).
* **Silkscreen**: Standard white or vendor‑exclusive fluorescent inks.
* **Surface Finish**: HASL‑lead‑free, ENIG, ENEPIG.

Selecting a vendor in **Export Settings** shows only supported options.

## 8. 3‑D Preview
* Press **G** or open the **3‑D** tab.
* Use left‑drag to orbit, right‑drag to pan, scroll to zoom.
* Toggle **UV Light Mode** to visualize fluorescent mask or ink.
* Click **Screenshot** to download a PNG for client proofing.

## 9. Design Rule Check (DRC)
* Click **Run DRC** before exporting.
* Errors are listed by layer and highlighted on the canvas.
* Common checks: trace width, clearance, annular ring, slot min width, board outline self‑intersection.

## 10. Exporting Gerber Bundle
1. Click **Export**.
2. Select a vendor preset (JLCPCB, OSH Park, PCBWay). Presets auto‑map layer names and stackups.
3. Review BOM preview (if copper‑connected electronics present).
4. Download ZIP. The bundle includes:  
   * `TopCopper.gbr`, `BottomCopper.gbr`  
   * `TopMask.gbr`, `BottomMask.gbr`  
   * `TopSilkscreen.gbr`, `BoardOutline.gbr`  
   * `Readme_vendor.txt` with recommended order settings.

## 11. Tips & Best Practices
* Keep decorative traces at least 1 mm from mounting screws to avoid shorts.
* For UV‑reactive effects, request black soldermask and specify ink wavelength (365 nm or 395 nm).
* Use 4‑layer boards when embedding LED drivers or preamp circuits.
* Check vendor minimums. OSH Park allows 0.15 mm trace/space, PCBWay allows down to 0.10 mm on 2‑layer FR‑4.

## 12. Glossary
* **SVG**: Scalable Vector Graphics, 2‑D vector format.
* **Gerber**: Standard file format for PCB fabrication data.
* **Stackup**: Arrangement of copper, dielectric, and mask layers.
* **DRC**: Automated design rule check.

## 13. Support & Feedback
* Docs & FAQ: *Coming soon*
* Email: *TBD*
* Discord: *TBD*

Happy crafting, and may your next pickguard sing both visually and sonically!

## 14. Usability Vision & Future Direction

StratoPCB’s next milestones focus on making the editor feel instantly familiar to anyone who has ever opened **Inkscape 1.x** or **early‑2000s Photoshop (6 → CS2)** while still honoring the realities of PCB manufacturing.

### North‑star principles

| Principle | Inspiration | How it translates |
|-----------|-------------|-------------------|
| **Layer‑first editing** | Photoshop Layers palette | Every object lives on exactly one PCB or artwork layer; drag to reorder, toggle, lock. |
| **Consistent toolbar order** | Inkscape left toolbar | Tools appear in familiar sequence—Select, Node, Pen, Text, Boolean ops, Color Picker—with matching single‑key shortcuts (`V`, `N`, `P`, `T`, …). |
| **Context‑aware inspector** | Photoshop Properties | Right‑side panel always reflects active tool or selection (stroke/fill, trace width, hatch parameters). |
| **Non‑destructive experimentation** | Photoshop adjustment layers | Unlimited undo/redo, named snapshots, and live filter stacks (mask, trace grow/shrink). |
| **Precision + fluidity** | Illustrator transforms | Numeric fields sit beside click‑drag handles that snap to grid or geometry. |
| **Command search** | Modern design apps | `⌘/Ctrl + K` opens an action palette covering every menu item, preference, or plugin command. |

### Five‑minute success goal
A designer comfortable in classic vector or bitmap tools should achieve their **first routed, fab‑ready pickguard within five minutes** of opening StratoPCB—no prior PCB CAD experience required.

Upcoming releases will ship incremental pieces of this vision, starting with the Layer palette overhaul and command search. Join the Discord channel *(TBD)* to weigh in on priorities.

