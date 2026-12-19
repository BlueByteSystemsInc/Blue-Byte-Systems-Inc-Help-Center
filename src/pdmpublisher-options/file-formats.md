---
title: File Formats | PDMPublisher Options
description: Select the file formats exported by the PDMPublisher PDM task or SOLIDWORKS add-in.
ms.date: 12/15/2026
ms.topic: reference
---

# File Formats

![File Formats setting in PDMPublisher for SOLIDWORKS](/images/pdmpublisher/solidworks/settings-publish-20261007.png)

Select the output formats to create during publishing. Both products can generate multiple formats in one job.

For SOLIDWORKS sheet metal parts in a PDM task, use [Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md) to choose DXF or DWG and the geometry to include.

> [!NOTE]
> This setting is shared by the **PDM task** and **SOLIDWORKS add-in**. The task can process selected PDM files, including supported Office documents. The add-in exports the SOLIDWORKS document currently open and its resolved references.

![File Formats dropdown in PDMPublisher for SOLIDWORKS](/images/pdmpublisher/solidworks/ui-preview/Settings/Settings_Publish_Dropdown13_Light_100.png)

## Format Names and Icons

Select one or more formats using the dropdown checkboxes. Each entry shows its name, extension, and icon.

## Inventor outputs in the PDM task

IPT parts, IAM assemblies and IDW or Inventor DWG drawings use the Inventor installation on the task host. Outputs depend on the document type and installed translators. See [Inventor output formats and settings](../pdmpublisher-inventor.md#output-formats), including native files, assembly packages, images, STEP, drawing PDF and sheet metal DXF.

## SOLIDWORKS Outputs

| Group | Formats |
| --- | --- |
| PDF and MBD | Adobe PDF (`pdf`), 3D PDF - MBD (`_3dpdf`) |
| Drawings | DWG (`dwg`), DXF (`dxf`) |
| [eDrawings](edrawings-export-settings.md) | eDrawings Part (`eprt`), eDrawings Assembly (`easm`), eDrawings Drawing (`edrw`) |
| CAD and interchange | STEP (`step`), IGES (`igs`), STL (`stl`), Parasolid Text (`x_t`), Parasolid Binary (`x_b`), ACIS (`sat`), 3D XML (`3dxml`), 3MF (`3mf`), IFC (`ifc`), Universal 3D (`u3d`), VRML (`wrl`), VDAFS (`vda`), CATIA Graphics (`cgr`), HCG (`hcg`), HOOPS HSF (`hsf`) |
| Web and images | HTML (`html`), Microsoft XAML (`xaml`), PNG (`png`), JPEG (`jpg`), TIF (`tif`), Bitmap (`bmp`), Adobe Illustrator (`ai`), Adobe Photoshop (`psd`) |

> [!NOTE]
> PDMPublisher removes formats that are not valid for the source document type. Some formats also depend on the SOLIDWORKS version and export capabilities installed on the computer. The task uses its configured SOLIDWORKS version; the add-in uses the currently running version.

## eDrawings Output

Configure measurement and property export in [eDrawings Export Settings](edrawings-export-settings.md).


## PDF Output

For a part or assembly, PDF output uses its associated drawing. The task first looks for a drawing with the same filename in the same folder; [Use PDM Search to Locate Drawings](use-pdm-search-to-locate-drawings.md) enables a wider vault search.

For a task launched on a drawing, choose its outputs under **File Formats**. Choose outputs for its referenced model separately under [Referenced model formats](../options.md#export-referenced-models-from-drawings).


The task resolves drawing references and rebuilds selected sheets before either PDF export method. See [Drawing preparation before PDF output](use-microsoft-print-to-pdf.md#drawing-preparation-before-pdf-output).
