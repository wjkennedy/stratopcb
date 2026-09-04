#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import zipfile
from datetime import datetime, timezone
from pathlib import Path

GERBER_EXTENSIONS = {".gbr", ".gbl", ".gbo", ".gbs", ".gm1", ".gto", ".gts", ".gtl", ".gbrjob"}
DRILL_EXTENSIONS = {".drl"}
REPORT_NAMES = {
    "reference-drc.json",
    "reference-drc.rpt",
    "drc_report.txt",
    "dfm_report.json",
    "manufacturing_risks.md",
}

SUPPLIER_SETTINGS = {
    "jlcpcb": {
        "supplier": "JLCPCB",
        "board_material": "FR4",
        "surface_finish": "lead_free_HASL",
        "copper_layers": 2,
        "order_notes": [
            "Passive decorative board, not an electrical circuit.",
            "Gerbers control production.",
            "Place manufacturer order number on the back side only if required.",
            "Preserve visible top-side artwork exactly as represented in Gerbers.",
            "Use routed cutouts and drill files as supplied.",
        ],
    },
    "oshpark": {
        "supplier": "OSHPark",
        "board_material": "FR4",
        "surface_finish": "ENIG",
        "copper_layers": 2,
        "order_notes": [
            "Passive decorative board, not an electrical circuit.",
            "Use OSHPark's purple solder mask and ENIG exposed copper as the intended material palette.",
            "Preserve visible top-side artwork exactly as represented in Gerbers.",
            "Place manufacturer order number on the back side only if required.",
            "Use routed cutouts and drill files as supplied.",
        ],
    },
    "pcbway": {
        "supplier": "PCBWay",
        "board_material": "FR4",
        "surface_finish": "lead_free_HASL",
        "copper_layers": 2,
        "order_notes": [
            "Passive decorative board, not an electrical circuit.",
            "Preserve visible top-side artwork exactly as represented in Gerbers.",
            "Use the quoted solder-mask color and surface finish as selected by staff.",
            "Use routed cutouts and drill files as supplied.",
        ],
    },
    "pcbway_uv": {
        "supplier": "PCBWay UV Color Printing",
        "board_material": "FR4",
        "surface_finish": "lead_free_HASL",
        "copper_layers": 2,
        "color_printing": {
            "process": "UV color printing",
            "finish_default": "matte_uv_color",
            "requires_background_soldermask": True,
            "maximum_single_piece_mm": [270, 470],
        },
        "order_notes": [
            "Passive decorative board, not an electrical circuit.",
            "Use PCBWay UV color printing for the uploaded artwork/reference image.",
            "Use the selected solder mask as the background color unless a full-side color print requires white solder mask for print quality.",
            "Use source_art/original_upload.svg and previews/front_preview.svg as the positioning/reference artwork.",
            "Avoid placing UV color print over solder mask openings, SMT pads, or through-hole pads.",
            "For bottom-side color printing, do not mirror the artwork; PCBWay prints with the bottom side facing up.",
            "Upload this ZIP as one package containing Gerbers, print image, positioning image, and order notes.",
        ],
    },
}


def bundle_arcname(path: Path, bundle_dir: Path) -> str:
    relative = path.relative_to(bundle_dir)
    if len(relative.parts) > 1 and relative.parts[0] in {
        "kicad_project",
        "previews",
        "source_art",
        "reports",
    }:
        return f"quote_bundle/{relative.as_posix()}"

    suffix = path.suffix.lower()
    if path.name in REPORT_NAMES:
        return f"quote_bundle/reports/{path.name}"
    if suffix in GERBER_EXTENSIONS or suffix in DRILL_EXTENSIONS:
        return f"quote_bundle/gerbers/{path.name}"
    return f"quote_bundle/{path.name}"


def build_order_notes(settings: dict) -> str:
    lines = [
        f"# {settings['supplier']} Order Notes",
        "",
        "This is a passive decorative FR4 guitar pickguard manufactured as a PCB.",
        "It has no assembled components and no intended electrical circuit.",
        "",
        "## Supplier Instructions",
        "",
    ]
    lines.extend(f"- {note}" for note in settings["order_notes"])
    lines.extend(
        [
            "",
            "## Staff Review Gate",
            "",
            "Staff must approve physical fit, visible artwork, material palette, and supplier quote settings before ordering.",
            "",
        ]
    )
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Package a fabrication bundle into a ZIP archive.")
    parser.add_argument("--bundle-dir", required=True)
    parser.add_argument("--vendor", required=True, choices=("jlcpcb", "pcbway", "pcbway_uv", "oshpark"))
    parser.add_argument("--output-zip", required=True)
    args = parser.parse_args()

    bundle_dir = Path(args.bundle_dir).resolve()
    output_zip = Path(args.output_zip).resolve()

    if not bundle_dir.exists():
        raise FileNotFoundError(f"Bundle directory not found: {bundle_dir}")

    output_zip.parent.mkdir(parents=True, exist_ok=True)
    if output_zip.exists():
        output_zip.unlink()

    settings = SUPPLIER_SETTINGS[args.vendor]
    files = sorted(
        path
        for path in bundle_dir.rglob("*")
        if path.is_file()
        and not any(part.startswith(".") for part in path.relative_to(bundle_dir).parts)
        and path.relative_to(bundle_dir).as_posix() != "manifest.json"
    )
    archive_entries = [{"source": path.relative_to(bundle_dir).as_posix(), "archive_path": bundle_arcname(path, bundle_dir)} for path in files]
    archive_paths = {entry["archive_path"] for entry in archive_entries}
    manifest = {
        "bundle_type": "quote_ready_manufacturing_bundle",
        "job_type": "pcb_art_pickguard",
        "phase": "passive_fr4_art",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "vendor": args.vendor,
        "supplier": settings["supplier"],
        "source_bundle_dir": str(bundle_dir),
        "files": archive_entries,
        "missing_optional_artifacts": sorted(
            artifact
            for artifact, expected_path in {
                "kicad_project": "quote_bundle/kicad_project/pickguard.kicad_pcb",
                "previews": "quote_bundle/previews/front_preview.svg",
                "source_art": "quote_bundle/source_art/original_upload.svg",
                "manufacturing_risks.md": "quote_bundle/reports/manufacturing_risks.md",
            }.items()
            if expected_path not in archive_paths and not (artifact == "manufacturing_risks.md")
        ),
        "review_required": True,
    }

    with zipfile.ZipFile(output_zip, mode="w", compression=zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("quote_bundle/manifest.json", json.dumps(manifest, indent=2) + "\n")
        archive.writestr("quote_bundle/supplier_settings.json", json.dumps(settings, indent=2) + "\n")
        archive.writestr("quote_bundle/README_ORDER_NOTES.md", build_order_notes(settings))
        archive.writestr(
            "quote_bundle/reports/manufacturing_risks.md",
            "# Manufacturing Risks\n\n"
            "- PCB houses optimize for functional boards, not fine-art surfaces.\n"
            "- HASL can scratch and may have surface variation.\n"
            "- Bare FR4 color and solder-mask appearance can vary by batch.\n"
            "- Staff approval is required before quoting or ordering.\n",
        )
        for path in files:
            arcname = bundle_arcname(path, bundle_dir)
            if arcname == "quote_bundle/reports/manufacturing_risks.md":
                continue
            archive.write(path, arcname=arcname)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
