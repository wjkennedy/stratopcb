#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
import importlib.util
from datetime import datetime, timezone

REPO_ROOT = Path(__file__).resolve().parents[1]
PYTHON_ROOT = REPO_ROOT / "python"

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


def run(args: list[str], cwd: Path | None = None) -> None:
    subprocess.run(
        args,
        check=True,
        cwd=str(cwd) if cwd else None,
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


def write_quote_artifacts(
    output_dir: Path,
    board_copy: Path,
    source_board: Path,
    svg_path: Path,
    import_result: dict,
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
        "artImport": import_result,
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
    parser = argparse.ArgumentParser(description="Render a pickguard fabrication bundle.")
    parser.add_argument("--source-board", required=True)
    parser.add_argument("--svg-path", required=True)
    parser.add_argument("--output-dir", required=True)
    parser.add_argument("--layer", default="F.SilkS")
    parser.add_argument("--width", type=float, required=True)
    parser.add_argument("--x", type=float, default=0.0)
    parser.add_argument("--y", type=float, default=0.0)
    parser.add_argument("--stroke-width", type=float, default=0.0)
    parser.add_argument("--filled", action="store_true", default=True)
    parser.add_argument("--fit-to-board-outline", action="store_true", default=False)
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

    with tempfile.TemporaryDirectory(prefix="stratopcb-pickguard-") as tmpdir:
        tmp_path = Path(tmpdir)
        board_copy = tmp_path / source_board.name
        shutil.copy2(source_board, board_copy)
        source_pro = source_board.with_suffix(".kicad_pro")
        if source_pro.exists():
            shutil.copy2(source_pro, board_copy.with_suffix(".kicad_pro"))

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

        result = import_svg_to_pcb(
            str(board_copy),
            str(svg_path),
            placement_x,
            placement_y,
            placement_width,
            layer=args.layer,
            stroke_width=args.stroke_width,
            filled=args.filled,
            use_viewbox_scale=True,
        )
        if not result.get("success"):
            raise RuntimeError(result.get("message", "SVG import failed"))

        write_quote_artifacts(output_dir, board_copy, source_board, svg_path, result)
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

    files = sorted(
        [
            item.name
            for item in output_dir.iterdir()
            if item.is_file() and not item.name.startswith(".") and item.name != "manifest.json"
        ]
    )
    manifest = {
        "sourceBoard": str(source_board),
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "files": files,
        "layer": args.layer,
        "width": placement_width,
        "x": placement_x,
        "y": placement_y,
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
