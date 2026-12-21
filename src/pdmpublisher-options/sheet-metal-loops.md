---
title: Loops | Sheet Metal Settings
description: Choose the perimeter, inner cutouts or all contours.
ms.topic: how-to
---

# Loops

[Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md) → Loops

Choose Loops to control which contours are exported. Face selection uses the same [face rules](sheet-metal-face.md). The illustration shows one outside edge, two round holes and one slot.

![All loops selected on the fixed face with two holes and a slot](/images/pdmpublisher/screenshots/task-metal-loops.png)

| Contours to export | Result for the example | Format |
| --- | --- | --- |
| Outer loop only | The stepped perimeter without holes or slot | DXF |
| Inner loops only | The two holes and the slot without the perimeter | DXF |
| All loops | The perimeter and all three cutouts | DXF or DWG |

The illustration is an example. If the actual face has no cutouts, Inner loops only reports that there are no inner loops.

Click OK and save the task to keep changes. Cancel discards changes to the dialog. Reset defaults restores the initial selections.
