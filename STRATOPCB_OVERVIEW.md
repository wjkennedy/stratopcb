# StratoPCB: artwork that is designed for the board that will be made

StratoPCB is a practical workspace for turning a PCB into a designed physical object—not just an electronic circuit.

It brings together artwork placement, PCB-layer routing, Gerber inspection, and fabrication packaging in one workflow. The result is a clearer path from an idea or illustration to a board a manufacturer can actually produce.

## Why this matters

Decorative and product-facing PCBs often sit between disciplines. A designer may think in color, composition, and the visible face of an object. A PCB manufacturer works from copper, solder mask, silkscreen, drill, and outline layers. When those two views are disconnected, it is easy to put artwork on the wrong side, pay for an unseen treatment, or discover a manufacturing issue after files have been sent out.

StratoPCB makes those decisions visible before production.

## What StratoPCB introduces

- An artwork workspace for placing SVG art on a board-shaped canvas.
- An explicit **installed face** choice: visible artwork can be routed to the front (`F.*`) or back (`B.*`) PCB layers intentionally.
- Layer-aware treatment of decorative copper, solder mask, and silkscreen rather than a generic image export.
- A 3D Gerber viewer that focuses on the selected visible face, while retaining board outline and drill information for inspection.
- Fabrication-ready bundles for services such as JLCPCB and PCBWay.
- One command-oriented interface: menus, palettes, keyboard shortcuts, and command search all invoke the same actions.

## The core value

StratoPCB reduces the gap between “this looks right on screen” and “this is right for the board.”

It helps people answer the questions that affect both appearance and cost:

- Which face will actually be visible after installation?
- Which PCB layers will create the intended visual effect?
- Is the artwork readable from the intended side?
- Are the outline, holes, art, and Gerbers aligned before ordering?
- Are we paying for a process on a side no one will see?

For a musician, maker, or product owner, this means more confidence that a custom pickguard or art board will look intentional when installed. For a fabricator or technical collaborator, it means the creative intent arrives as inspectable manufacturing data rather than an ambiguous image attachment.

## Who it is for

StratoPCB is useful to people who are curious about custom hardware as well as people ready to manufacture it:

- makers creating one-off boards, panels, instruments, and enclosures;
- artists exploring solder mask, copper, and silkscreen as physical media;
- product teams that need a shared visual and fabrication review step;
- fabrication partners who need clear Gerbers, drills, and layer intent;
- anyone who wants to understand how a graphic becomes a manufactured PCB.

## A more understandable manufacturing workflow

The goal is not to hide PCB complexity. It is to organize that complexity around decisions people can understand: choose the visible face, place the art, inspect the result, and produce the bundle.

That makes the workflow easier to learn, easier to review, and less likely to waste material or manufacturing effort. StratoPCB treats the PCB as both an engineered object and a visible surface—because, in many products, it is both.
