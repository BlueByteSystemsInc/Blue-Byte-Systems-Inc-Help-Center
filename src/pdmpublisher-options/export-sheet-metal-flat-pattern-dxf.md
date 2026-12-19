---
title: Sheet Metal Export Settings | PDMPublisher
description: Export flat patterns, faces, contours and model views from SOLIDWORKS parts to DXF or DWG in a PDM task.
ms.date: 12/19/2026
ms.topic: reference
---

# Sheet metal export settings

In PDM Administration, open the task and select Publish. Under Specialized exports, enable Export sheet metal parts to DXF or DWG and click Sheet Metal Settings. Choose DXF or DWG in the upper right corner.

You can use this option without selecting a separate drawing format. The task processes the configurations you select for the part.

Choose DXF for outer or inner contours only, or to flip an axis. DWG exports the complete outline and cutouts without mirroring. If SOLIDWORKS reports a DWG export failure, try DXF.

## Flat pattern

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

## Face

Choose Face to export a planar face and its cutouts. The task unfolds the part for selection and restores its previous state afterward.

![Named face selected with the Face name field ready for input](/images/pdmpublisher/screenshots/task-metal-face.png)

Under Select face by, choose one rule.

1. Flat pattern fixed face uses the face that stays in place when SOLIDWORKS unfolds the part.
2. Largest planar face selects the largest flat surface. If two faces tie, use the fixed face or a named face.
3. Named face uses a name assigned in SOLIDWORKS. Fill the empty Face name field shown above with a name such as `LASER_FACE`.

If the rule cannot identify exactly one planar face, the task skips that export and reports the file and configuration.

## Loops

Choose Loops to control which contours are exported. Face selection uses the same [face rules](#face). The illustration shows one outside edge, two round holes and one slot.

![All loops selected on the fixed face with two holes and a slot](/images/pdmpublisher/screenshots/task-metal-loops.png)

| Contours to export | Result for the example | Format |
| --- | --- | --- |
| Outer loop only | The stepped perimeter without holes or slot | DXF |
| Inner loops only | The two holes and the slot without the perimeter | DXF |
| All loops | The perimeter and all three cutouts | DXF or DWG |

The illustration is an example. If the actual face has no cutouts, Inner loops only reports that there are no inner loops.

## Model views

Choose Model views for projections of the active configuration. No views are selected in this example. Select at least one before clicking OK.

![Model views with standard choices, a custom view field and Single file selected](/images/pdmpublisher/screenshots/task-metal-views.png)

1. Select any combination of Front, Back, Top, Bottom, Right, Left and Isometric.
2. For a saved view, enter its name in Custom view name and click Add view. The view must exist in each part you process.
3. Select Also export a flat pattern for each body if you need unfolded parts alongside the views.
4. Under Output files, choose Single file to group the views or Separate file for each view to include the view name in each filename.

## Advanced settings

Expand Advanced settings under any export method. The controls are gray in this example because Override SOLIDWORKS export preferences is clear. Leave it clear to use the task computer’s settings or select it to make changes for this export.

![Advanced settings expanded with SOLIDWORKS preference overrides turned off](/images/pdmpublisher/screenshots/task-metal-advanced.png)

| Setting | How to choose |
| --- | --- |
| DXF / DWG version | Choose R2018, R2013, R2010 or R2007 to match the receiving software. |
| Export orientation | Keep the model orientation, or choose Flip X or Flip Y to mirror a DXF. |
| Fonts | Choose AutoCAD STANDARD only for a standard font or TrueType fonts to use TrueType text. |
| Line styles | Choose AutoCAD standard styles or SOLIDWORKS custom styles to match the receiving system. |
| Use a custom mapping file | Select Browse to choose a file that maps SOLIDWORKS entities to output layers and styles. The task computer must be able to read it. |
| Merge nearby endpoints | Joins endpoints within the specified tolerance. Enter a positive value in millimeters, such as `0.01`. Check that small intentional gaps remain open. |
| Export splines as | Choose Splines to keep curves or Polylines for equipment that needs straight segments. |

### Custom mapping file

Select Override SOLIDWORKS export preferences and Use a custom mapping file. Choose Browse for a fixed path or use the arrow in the path field to insert the same placeholders as Export Location and Filename.

![Vault root folder followed by the path to Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Select Vault root folder and type `\Standards\Laser.map` after the placeholder. The task saves the following template.

`(VaultRootFolder)\Standards\Laser.map`

The task resolves the path for each configuration on the task computer. If the local vault root is `C:\Projects`, the example opens `C:\Projects\Standards\Laser.map`. If the file is missing, check the reported path and make sure the task account can read the local file.

Click OK and save the task to keep changes. Cancel discards changes to the dialog. Reset defaults restores the initial selections.

## SOLIDWORKS desktop

In PDMPublisher for SOLIDWORKS, enable the flat pattern DXF option and open Flat Pattern Settings. Select the geometry to include and choose whether each body needs its own DXF. See [SOLIDWORKS publishing options](../pdmpublishersolidworks_options.md).

## Inventor sheet metal

For an Inventor sheet metal part, enable Create missing sheet metal flat patterns in the Inventor section to unfold the part temporarily without saving the source. See [Publish Inventor Files](../pdmpublisher-inventor.md).
