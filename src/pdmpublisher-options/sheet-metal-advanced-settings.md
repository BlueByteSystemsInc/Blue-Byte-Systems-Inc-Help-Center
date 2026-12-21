---
title: Advanced settings | Sheet Metal Settings
description: Set the file version, orientation, fonts, line styles and curve options.
ms.topic: how-to
---

# Advanced settings

[Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md) → Advanced settings

Expand Advanced settings under any export method. The controls are gray in this example because Override SOLIDWORKS export preferences is clear. Leave it clear to use the task computer’s settings or select it to make changes for this export.

![Advanced settings expanded with SOLIDWORKS preference overrides turned off](/images/pdmpublisher/screenshots/task-metal-advanced.png)

| Setting | How to choose |
| --- | --- |
| DXF / DWG version | Choose R2018, R2013, R2010 or R2007 to match the receiving software. |
| Export orientation | Keep the model orientation, or choose Flip X or Flip Y to mirror a DXF. |
| Fonts | Choose AutoCAD STANDARD only for a standard font or TrueType fonts to use TrueType text. |
| Line styles | Choose AutoCAD standard styles or SOLIDWORKS custom styles to match the receiving system. |
| [Use a custom mapping file](sheet-metal-custom-mapping-file.md) | Select Browse to choose a file that maps SOLIDWORKS entities to output layers and styles. The task computer must be able to read it. |
| Merge nearby endpoints | Joins endpoints within the specified tolerance. Enter a positive value in millimeters, such as `0.01`. Check that small intentional gaps remain open. |
| Export splines as | Choose Splines to keep curves or Polylines for equipment that needs straight segments. |

Click OK and save the task to keep changes. Cancel discards changes to the dialog. Reset defaults restores the initial selections.
