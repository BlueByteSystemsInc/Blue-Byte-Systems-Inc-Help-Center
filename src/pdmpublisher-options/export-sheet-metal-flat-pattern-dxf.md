---
title: Sheet Metal Settings | PDMPublisher
description: Export flat patterns, faces, contours and model views from SOLIDWORKS parts to DXF or DWG in a PDM task.
ms.date: 12/19/2026
ms.topic: reference
---

# Sheet Metal Settings

In PDM Administration, open the task and select Publish. Under Specialized exports, enable Export sheet metal parts to DXF or DWG and click Sheet Metal Settings. Choose DXF or DWG in the upper right corner.

You can use this option without selecting a separate drawing format. The task processes the configurations you select for the part.

Choose DXF for outer or inner contours only, or to flip an axis. DWG exports the complete outline and cutouts without mirroring. If SOLIDWORKS reports a DWG export failure, try DXF.

## [Flat pattern](sheet-metal-flat-pattern.md)

Export the unfolded outline, bend lines and other manufacturing details.

## [Face](sheet-metal-face.md)

Export one planar face with its cutouts.

## [Loops](sheet-metal-loops.md)

Choose the perimeter, inner cutouts or all contours.

## [Model views](sheet-metal-model-views.md)

Export standard or saved views from the active configuration.

## [Advanced settings](sheet-metal-advanced-settings.md)

Set the file version, orientation, fonts, line styles and curve options.

## [Custom mapping file](sheet-metal-custom-mapping-file.md)

Map entities to layers using a fixed path or a vault placeholder.

## Multiple bodies

Single file groups the flat patterns in one file. Separate file for each body adds the body name to each output. For Face or Loops, choose separate files when the part has several flat patterns. The [Split bodies setting](split-bodies.md) controls other model exports.

## SOLIDWORKS desktop

In PDMPublisher for SOLIDWORKS, enable the flat pattern DXF option and open Flat Pattern Settings. Select the geometry to include and choose whether each body needs its own DXF. See [SOLIDWORKS publishing options](../pdmpublishersolidworks_options.md).

## Inventor sheet metal

For an Inventor sheet metal part, enable Create missing sheet metal flat patterns in the Inventor section to unfold the part temporarily without saving the source. See [Publish Inventor Files](../pdmpublisher-inventor.md).
