#!/usr/bin/env python3
from __future__ import annotations

import argparse
import copy
import importlib.util
import json
import re
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[1]
PYTHON_ROOT = REPO_ROOT / "python"
TARGET_LAYERS = [
    "F.SilkS",
    "B.SilkS",
    "F.Cu",
    "B.Cu",
    "F.Mask",
    "B.Mask",
]
DRAWABLE_TAGS = {"path", "rect", "circle", "ellipse", "polygon", "polyline", "line"}

if str(PYTHON_ROOT) not in sys.path:
    sys.path.insert(0, str(PYTHON_ROOT))

from utils.kicad_cli import kicad_cli_not_found_message, resolve_kicad_cli

KICAD_CLI = resolve_kicad_cli()
SVG_IMPORT_PATH = PYTHON_ROOT / "commands" / "svg_import.py"
spec = importlib.util.spec_from_file_location("svg_import", SVG_IMPORT_PATH)
if spec is None or spec.loader is None:
    raise RuntimeError(f"Unable to load SVG importer from {SVG_IMPORT_PATH}")
svg_import = importlib.util.module_from_spec(spec)
spec.loader.exec_module(svg_import)
import_svg_to_pcb = svg_import.import_svg_to_pcb

COLOR_TO_LAYER = {
    "silkscreen": "F.SilkS",
    "copper": "F.Cu",
    "mask": "F.Mask",
}


def run(args: list[str]) -> None:
    subprocess.run(
        args,
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def prepare_output_dir(output_dir: Path) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    for item in output_dir.iterdir():
        if item.name.startswith("."):
            continue
        if item.is_dir():
            shutil.rmtree(item)
        else:
            item.unlink()


def edge_cuts_bbox(board_path: Path) -> tuple[float, float, float, float]:
    text = board_path.read_text(encoding="utf-8", errors="ignore")
    blocks = re.findall(r"\(gr_[\s\S]*?\n\t\)", text)
    points: list[tuple[float, float]] = []
    for block in blocks:
        if 'layer "Edge.Cuts"' not in block:
            continue
        for x_str, y_str in re.findall(
            r"\((?:start|end|mid|center|xy)\s+([-+]?\d*\.?\d+)\s+([-+]?\d*\.?\d+)\)",
            block,
        ):
            points.append((float(x_str), float(y_str)))
    if not points:
        raise RuntimeError(f"Unable to find Edge.Cuts geometry in {board_path}")
    xs = [point[0] for point in points]
    ys = [point[1] for point in points]
    return min(xs), min(ys), max(xs), max(ys)


def normalize_color(value: str | None) -> str:
    if not value:
        return ""
    value = value.strip().lower()
    if value.startswith("rgb"):
        return value
    return value


def classify_color(element: ET.Element) -> str | None:
    explicit = element.attrib.get("data-kicad-layer") or element.attrib.get("data-layer")
    if explicit in TARGET_LAYERS:
        return explicit
    if explicit:
        return None

    fill = normalize_color(element.attrib.get("fill"))
    stroke = normalize_color(element.attrib.get("stroke"))
    candidate = fill if fill and fill != "none" else stroke
    if not candidate:
        return None

    if candidate in {
        "#d9f2f6",
        "#8ad7ff",
        "#74d7c9",
        "#88e5d6",
        "#f4f1e8",
        "#f8f1da",
        "#ffffff",
        "#fff",
        "white",
    }:
        return "F.SilkS"
    if candidate in {
        "#ffc96b",
        "#ffd28d",
        "#ffcd73",
        "#f3b85c",
        "#f4c86b",
    }:
        return "F.Cu"
    if candidate in {"#071018", "#07131a", "#08131d", "#0b1721", "#000000", "black"}:
        return "F.Mask"

    if candidate.startswith("rgb("):
        numbers = [int(v) for v in re.findall(r"\d+", candidate)[:3]]
        if len(numbers) == 3:
            r, g, b = numbers
            if r > 220 and g > 220 and b > 220:
                return "F.SilkS"
            if r > 180 and g > 120 and b < 160:
                return "F.Cu"
            if r < 80 and g < 80 and b < 80:
                return "F.Mask"

    return None


def clone_svg_with_predicate(root: ET.Element, predicate) -> ET.Element | None:
    tag = root.tag.lower()
    if tag.endswith("svg"):
        clone = ET.Element(root.tag, root.attrib)
        clone.text = root.text
        clone.tail = root.tail
        for child in list(root):
            kept = clone_svg_with_predicate(child, predicate)
            if kept is not None:
                clone.append(kept)
        return clone if len(clone) else None

    if tag.endswith("defs"):
        return copy.deepcopy(root)

    if predicate(root):
        return copy.deepcopy(root)

    clone = ET.Element(root.tag, root.attrib)
    clone.text = root.text
    clone.tail = root.tail
    for child in list(root):
        kept = clone_svg_with_predicate(child, predicate)
        if kept is not None:
            clone.append(kept)
    if len(clone):
        return clone
    return None


def build_layer_svg(source: ET.ElementTree, layer: str) -> ET.ElementTree | None:
    root = source.getroot()

    def predicate(element: ET.Element) -> bool:
      if element.tag.lower().endswith("svg"):
          return True
      if element.tag.lower().endswith("defs"):
          return True
      return classify_color(element) == layer

    clone = clone_svg_with_predicate(root, predicate)
    if clone is None:
        return None
    return ET.ElementTree(clone)


def tag_name(element: ET.Element) -> str:
    return re.sub(r"^\{[^}]+\}", "", element.tag).lower()


def scan_layer_counts(root: ET.Element) -> dict[str, int]:
    counts: dict[str, int] = {}

    def visit(element: ET.Element, inherited_layer: str | None = None) -> None:
        tag = tag_name(element)
        if tag.endswith("defs"):
            return
        if tag.endswith("svg"):
            for child in list(element):
                visit(child, inherited_layer)
            return

        explicit_layer = classify_color(element)
        layer = explicit_layer or inherited_layer
        if tag in DRAWABLE_TAGS and layer:
            counts[layer] = counts.get(layer, 0) + 1

        for child in list(element):
            visit(child, layer)

    visit(root)
    return counts


def write_quote_artifacts(
    output_dir: Path,
    board_copy: Path,
    source_board: Path,
    svg_path: Path,
    layer_counts: dict[str, int],
    import_results: list[dict],
) -> None:
    project_dir = output_dir / "kicad_project"
    source_art_dir = output_dir / "source_art"
    reports_dir = output_dir / "reports"
    project_dir.mkdir(parents=True, exist_ok=True)
    source_art_dir.mkdir(parents=True, exist_ok=True)
    reports_dir.mkdir(parents=True, exist_ok=True)

    shutil.copy2(board_copy, project_dir / "pickguard.kicad_pcb")
    generated_pro = board_copy.with_suffix(".kicad_pro")
    if generated_pro.exists():
        shutil.copy2(generated_pro, project_dir / "pickguard.kicad_pro")
    shutil.copy2(svg_path, source_art_dir / "original_upload.svg")

    palette_map = {
        "layerCounts": layer_counts,
        "colorRouting": {
            "white_or_light": "F.SilkS",
            "gold_or_copper": "F.Cu",
            "black_or_dark": "F.Mask",
            "explicit": "data-kicad-layer or data-layer",
        },
    }
    (source_art_dir / "palette_map.json").write_text(json.dumps(palette_map, indent=2) + "\n", encoding="utf-8")

    dfm_report = {
        "jobType": "pcb_art_pickguard",
        "phase": "passive_fr4_art",
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "sourceBoard": str(source_board),
        "checks": {
            "closedOutline": "delegated_to_kicad_drc",
            "holeLocationsMatchTemplate": "requires_staff_fit_check",
            "pickupRoutesHaveCornerRadius": "requires_staff_fit_check",
            "silkscreenMinimumsChecked": "requires_supplier_profile",
            "copperToEdgeChecked": "delegated_to_kicad_drc",
            "maskOpeningMinimumsChecked": "requires_supplier_profile",
            "noUnintendedElectricalCircuit": "passive_art_export",
            "gerberPreviewRequired": True,
        },
        "layerCounts": layer_counts,
        "artImports": import_results,
        "reviewRequired": True,
    }
    (reports_dir / "dfm_report.json").write_text(json.dumps(dfm_report, indent=2) + "\n", encoding="utf-8")
    (reports_dir / "manufacturing_risks.md").write_text(
        "# Manufacturing Risks\n\n"
        "- Staff must approve physical fit against the guitar before ordering.\n"
        "- PCB fabrication can vary in solder-mask color, FR4 color, HASL texture, scratches, and registration.\n"
        "- Fine silkscreen fills and thin mask slivers may not reproduce exactly as rendered.\n"
        "- Confirm supplier order-number placement before quote approval.\n",
        encoding="utf-8",
    )


def export_previews(output_dir: Path, board_copy: Path) -> list[str]:
    previews_dir = output_dir / "previews"
    previews_dir.mkdir(parents=True, exist_ok=True)
    preview_specs = [
        ("front_preview.svg", "F.Cu,F.Mask,F.SilkS,Edge.Cuts"),
        ("back_preview.svg", "B.Cu,B.Mask,B.SilkS,Edge.Cuts"),
        ("drill_cutout_preview.svg", "Edge.Cuts"),
    ]
    written: list[str] = []
    for filename, layers in preview_specs:
        output_svg = previews_dir / filename
        cmd = [
            KICAD_CLI,
            "pcb",
            "export",
            "svg",
            "--output",
            str(output_svg),
            "--mode-single",
            "--exclude-drawing-sheet",
            "--page-size-mode",
            "2",
            "--layers",
            layers,
            str(board_copy),
        ]
        result = subprocess.run(cmd, capture_output=True, text=True)
        if output_svg.exists():
            written.append(f"previews/{filename}")
        elif result.returncode != 0:
            (previews_dir / f"{filename}.error.txt").write_text(
                result.stderr.strip() or result.stdout.strip() or "KiCad SVG export failed",
                encoding="utf-8",
            )
    return written


def main() -> int:
    parser = argparse.ArgumentParser(description="Import color-routed SVG art into PCB layers.")
    parser.add_argument("--source-board", required=True)
    parser.add_argument("--svg-path", required=True)
    parser.add_argument("--output-dir", required=True)
    parser.add_argument("--x", type=float, default=0.0)
    parser.add_argument("--y", type=float, default=0.0)
    parser.add_argument("--width", type=float, required=True)
    parser.add_argument("--stroke-width", type=float, default=0.0)
    parser.add_argument("--filled", action="store_true", default=True)
    parser.add_argument("--route-by-color", action="store_true", default=True)
    parser.add_argument("--fit-to-board-outline", action="store_true", default=False)
    parser.add_argument("--art-side", choices=("front", "back"), default="front")
    args = parser.parse_args()

    source_board = Path(args.source_board).resolve()
    svg_path = Path(args.svg_path).resolve()
    output_dir = Path(args.output_dir).resolve()

    if KICAD_CLI is None:
        raise RuntimeError(kicad_cli_not_found_message())
    if not source_board.exists():
        raise FileNotFoundError(f"Source board not found: {source_board}")
    if not svg_path.exists():
        raise FileNotFoundError(f"SVG not found: {svg_path}")

    prepare_output_dir(output_dir)

    with tempfile.TemporaryDirectory(prefix="stratopcb-svg-route-") as tmpdir:
        tmp_path = Path(tmpdir)
        board_copy = tmp_path / source_board.name
        shutil.copy2(source_board, board_copy)
        source_pro = source_board.with_suffix(".kicad_pro")
        if source_pro.exists():
            shutil.copy2(source_pro, board_copy.with_suffix(".kicad_pro"))

        svg_tree = ET.parse(svg_path)
        layer_counts = scan_layer_counts(svg_tree.getroot())
        dominant_layer = max(layer_counts, key=layer_counts.get) if layer_counts else "F.SilkS"
        import_results: list[dict] = []
        placement_x = args.x
        placement_y = args.y
        placement_width = args.width
        placement_bbox = None
        if args.fit_to_board_outline:
            min_x, min_y, max_x, max_y = edge_cuts_bbox(board_copy)
            placement_x = min_x
            placement_y = min_y
            placement_width = max_x - min_x
            placement_bbox = {
                "x": min_x,
                "y": min_y,
                "width": max_x - min_x,
                "height": max_y - min_y,
            }

        if args.route_by_color and len(layer_counts) > 1:
            routed = False
            for layer_name in TARGET_LAYERS:
                if layer_counts.get(layer_name, 0) == 0:
                    continue
                layer_tree = build_layer_svg(svg_tree, layer_name)
                if layer_tree is None:
                    continue
                layer_svg = tmp_path / f"{layer_name.replace('.', '_')}.svg"
                layer_tree.write(layer_svg, encoding="utf-8", xml_declaration=True)
                result = import_svg_to_pcb(
                    str(board_copy),
                    str(layer_svg),
                    placement_x,
                    placement_y,
                    placement_width,
                    layer=layer_name,
                    stroke_width=args.stroke_width,
                    filled=args.filled,
                    use_viewbox_scale=True,
                )
                if not result.get("success"):
                    if result.get("message") == "No drawable shapes found in SVG":
                        continue
                    raise RuntimeError(result.get("message", "SVG import failed"))
                import_results.append({"layer": layer_name, **result})
                routed = True
            if not routed:
                result = import_svg_to_pcb(
                    str(board_copy),
                    str(svg_path),
                    placement_x,
                    placement_y,
                    placement_width,
                    layer=dominant_layer,
                    stroke_width=args.stroke_width,
                    filled=args.filled,
                    use_viewbox_scale=True,
                )
                if not result.get("success"):
                    raise RuntimeError(result.get("message", "SVG import failed"))
                import_results.append({"layer": dominant_layer, **result})
        else:
            result = import_svg_to_pcb(
                str(board_copy),
                str(svg_path),
                placement_x,
                placement_y,
                placement_width,
                layer=dominant_layer,
                stroke_width=args.stroke_width,
                filled=args.filled,
                use_viewbox_scale=True,
            )
            if not result.get("success"):
                raise RuntimeError(result.get("message", "SVG import failed"))
            import_results.append({"layer": dominant_layer, **result})

        write_quote_artifacts(output_dir, board_copy, source_board, svg_path, layer_counts, import_results)
        previews = export_previews(output_dir, board_copy)

        run(
            [
                KICAD_CLI,
                "pcb",
                "export",
                "gerbers",
                "--output",
                str(output_dir),
                "--layers",
                "F.Cu,B.Cu,F.SilkS,B.SilkS,F.Mask,B.Mask",
                "--common-layers",
                "Edge.Cuts",
                "--use-drill-file-origin",
                str(board_copy),
            ]
        )
        run(
            [
                KICAD_CLI,
                "pcb",
                "export",
                "gerbers",
                "--output",
                str(output_dir),
                "--layers",
                "Edge.Cuts",
                str(board_copy),
            ]
        )
        run(
            [
                KICAD_CLI,
                "pcb",
                "export",
                "drill",
                "--output",
                str(output_dir),
                "--excellon-separate-th",
                "--drill-origin",
                "plot",
                str(board_copy),
            ]
        )

        drc_json = output_dir / "reference-drc.json"
        drc_report = output_dir / "reference-drc.rpt"
        drc_cmd = [
            KICAD_CLI,
            "pcb",
            "drc",
            "--format",
            "json",
            "--output",
            str(drc_json),
            "--units",
            "mm",
            str(board_copy),
        ]
        result = subprocess.run(drc_cmd, capture_output=True, text=True)
        if result.returncode != 0 and result.stderr.strip():
            drc_json.write_text(
                json.dumps(
                    {
                        "success": False,
                        "message": "DRC command failed",
                        "stderr": result.stderr.strip(),
                    },
                    indent=2,
                )
                + "\n",
                encoding="utf-8",
            )

        report_cmd = [
            KICAD_CLI,
            "pcb",
            "drc",
            "--format",
            "report",
            "--output",
            str(drc_report),
            "--units",
            "mm",
            str(board_copy),
        ]
        subprocess.run(report_cmd, capture_output=True, text=True)

    files = sorted(
        item.name
        for item in output_dir.iterdir()
        if item.is_file() and not item.name.startswith(".") and item.name != "manifest.json"
    )
    manifest = {
        "sourceBoard": str(source_board),
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "files": files,
        "layerCounts": layer_counts,
        "routeByColor": args.route_by_color,
        "artSide": args.art_side,
        "placement": {
            "x": placement_x,
            "y": placement_y,
            "width": placement_width,
            "fitToBoardOutline": args.fit_to_board_outline,
            "boardOutline": placement_bbox,
        },
        "quoteArtifacts": {
            "kicadProject": "kicad_project/pickguard.kicad_pcb",
            "sourceArt": "source_art/original_upload.svg",
            "paletteMap": "source_art/palette_map.json",
            "dfmReport": "reports/dfm_report.json",
            "manufacturingRisks": "reports/manufacturing_risks.md",
            "previews": previews,
        },
        "reviewRequired": True,
    }
    (output_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"success": True, "manifest": str(output_dir / "manifest.json"), "files": files}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
