---
title: Flat pattern | Sheet Metal Settings
description: Export the unfolded outline, bend lines and other manufacturing details.
ms.topic: how-to
---

# Flat pattern

[Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md) → Flat pattern

Choose Flat pattern for an unfolded part. Select at least one entity. The example includes the cutting outline and bend lines, keeps only the smaller hole diameter and adds a filename suffix.

![Flat pattern with geometry, bend lines, inner diameter and filename suffix selected](/images/pdmpublisher/screenshots/task-metal-flat.png)

| Setting | What it adds or changes |
| --- | --- |
| Flat pattern geometry | Includes the perimeter and cutouts. Keep this selected for a cutting profile. |
| Bend lines | Marks fold locations. Clear this if the shop wants only cutting paths. |
| Hidden edges | Includes edges hidden in the flat view. |
| Sketches | Includes sketch geometry. Check for extra lines before cutting. |
| Merge coplanar faces | Removes boundaries between adjoining faces on the same plane. |
| Library features | Includes geometry from library features. |
| Forming tools | Includes details from formed features. |
| Bounding box | Draws a rectangle around the unfolded part to show the stock size. |
| Export only the inner diameter of countersink holes | Omits the larger countersink circle for supported Hole Wizard holes. |
| Append `-FlatPattern` to the filename | Gives a part export a distinct name, such as `Bracket-FlatPattern.dxf`, to avoid a conflict with a drawing export. |

## Multiple bodies

Single file groups the flat patterns in one file. Separate file for each body adds the body name to each output. For Face or Loops, choose separate files when the part has several flat patterns. The [Split bodies setting](split-bodies.md) controls other model exports.

Click OK and save the task to keep changes. Cancel discards changes to the dialog. Reset defaults restores the initial selections.
