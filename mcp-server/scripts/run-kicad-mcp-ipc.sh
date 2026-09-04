#!/usr/bin/env bash
# Start KiCAD MCP Server against a running KiCad IPC API server.
# This is deliberately a foreground process: MCP's stdio transport must remain
# connected to the client that launches it.

set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
node_bin="${KICAD_MCP_NODE:-/opt/homebrew/opt/node@22/bin/node}"
kicad_python="${KICAD_PYTHON:-/Applications/KiCad/KiCad.app/Contents/Frameworks/Python.framework/Versions/Current/bin/python3}"
kicad_pythonpath="/Applications/KiCad/KiCad.app/Contents/Frameworks/Python.framework/Versions/3.9/lib/python3.9/site-packages"
server_entry="$repo_root/dist/index.js"

[[ -x "$node_bin" ]] || { echo "Node executable not found: $node_bin" >&2; exit 1; }
[[ -x "$kicad_python" ]] || { echo "KiCad Python not found: $kicad_python" >&2; exit 1; }
[[ -f "$server_entry" ]] || { echo "Built MCP server not found: $server_entry" >&2; exit 1; }

# Prefer the live IPC API, but keep pcbnew/SWIG available for operations such
# as schematic-to-board synchronization that still use the legacy handler.
export KICAD_BACKEND=auto
export KICAD_PYTHON="$kicad_python"
export PYTHONPATH="$kicad_pythonpath${PYTHONPATH:+:$PYTHONPATH}"
export LOG_LEVEL="${LOG_LEVEL:-info}"

cd "$repo_root"
exec "$node_bin" "$server_entry"
