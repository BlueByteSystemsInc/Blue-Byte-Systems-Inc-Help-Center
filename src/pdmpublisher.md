---
title: PDM Task overview
description: PDMPublisher PDM Task automatically publishes SOLIDWORKS files from SOLIDWORKS PDM to PDF, STEP, DXF and other formats. You can add annotations, apply conditions, merge PDFs and schedule publishing.
ms.date: 12/18/2026
ms.topic: overview
---

# PDMPublisher PDM Task

PDMPublisher PDM Task automatically publishes SOLIDWORKS files from SOLIDWORKS PDM to PDF, STEP, DXF and other formats. You can add annotations, apply conditions, merge PDFs and schedule publishing.

![Publish settings in PDM Administration](/images/pdmpublisher/screenshots/task-publish-output.png)

[Watch the quick demo](pdmpublisherdemo.md) · [PDMPublisher for SOLIDWORKS](pdmpublishersolidworks.md)

## Get started

### 1. Requirements

Use SOLIDWORKS PDM Professional 2018 SP0 or later. On each task computer, install the SOLIDWORKS version selected in the task for SOLIDWORKS files, Microsoft Word or Excel for the corresponding Office files, and Autodesk Inventor for Inventor files. HTML export requires eDrawings Professional.

Check that the task account can open the source files and add or edit files in the output folder. If vault logging is enabled, check access to the log folder too.

### 2. Install

Install PDMPublisher in the vault with [PDMDeploy](updateaddinswithcdpdm.md). For a [trial](pdmpublishertrial.md), follow the confirmation email. If you purchased a license, your order email also provides installation instructions.

For a [manual installation](installingpdmaddins.md), download the CEX file, open Properties in Windows and select Unblock if it appears. Click OK, then import the file in PDM Administration.

### 3. Activate your license

After adding PDMPublisher to the vault, right click PDMPublisher in PDM Administration and select Manage license. Enter the key from your order or trial confirmation and click Activate. [License management](licensespdmpublisher.md).

### 4. Set up your first task

1. Open your vault in PDM Administration. Right click Tasks and choose New Task.
2. Name the task, choose PDMPublisher and select the computers allowed to run it.
3. On Publish, choose the input types, output formats, folder and filename. For assemblies, check the BOM layout.
4. Check the task with [Assistant](pdmpublisher-assistant.md) before saving.
5. Save the task and run it on a sample file. Check the output before scheduling it.

[More formats](propertiespagepdmpublisher.md) · [Publish settings in PDM Administration](options.md)

## Supported formats

| Format | Source file types | Requirements and notes |
| --- | --- | --- |
| PDF (`.pdf`) | Drawings, Word documents and Excel workbooks | Select PDF for a standard document. |
| 3D PDF (`.pdf`) | Parts and assemblies | Choose 3D PDF for an interactive model. |
| DXF (`.dxf`), DWG (`.dwg`) | Drawings and sheet metal parts | For a part, open [Sheet Metal Settings](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). |
| eDrawings (`.eprt`, `.easm`, `.edrw`) | Parts, assemblies and drawings | The extension follows the source type. |
| STEP (`.step`), IGES (`.igs`), STL (`.stl`), Parasolid (`.x_t`, `.x_b`), ACIS (`.sat`) | Models | Availability depends on the source and installed translators. |
| HTML (`.html`) | Supported SOLIDWORKS files | Requires eDrawings Professional. |
| PNG (`.png`), JPEG (`.jpg`), TIFF (`.tif`), BMP (`.bmp`), XAML (`.xaml`), Illustrator (`.ai`), Photoshop (`.psd`) | Supported SOLIDWORKS files | Check the available choices in [File Formats](pdmpublisher-options/file-formats.md). |
| 3D XML (`.3dxml`), 3MF (`.3mf`), IFC (`.ifc`), Universal 3D (`.u3d`), VRML (`.wrl`), VDAFS (`.vda`), CATIA Graphics (`.cgr`), HCG (`.hcg`), HOOPS (`.hsf`) | Models | Availability depends on the source and installed translators. |

## Supported input files

SOLIDWORKS (`.sldprt`, `.sldasm`, `.slddrw`). Parts, assemblies and drawings. Configure how the task handles references.

Microsoft Office (`.doc`, `.docx`, `.xls`, `.xlsx`, `.xlsm`). Word documents and Excel workbooks for PDF export.

[Autodesk Inventor](pdmpublisher-inventor.md) (`.ipt`, `.iam`, `.idw`, `.dwg`). Parts, assemblies and drawings. Activate Inventor on each task computer and enable the corresponding input types.

## Updating the task

In PDM Administration, right click PDMPublisher and choose Update PDMPublisher. Follow the prompts and check the installed build in the vault.

[PDMDeploy](updateaddinswithcdpdm.md) · [Release notes](pdmpublisher-task-release-notes.md) · [Update from PDM Administration](pdmpublisher-task-updater.md)

See also · [Theme settings](pdmpublisher-theme-settings.md)

## Support

[Create a support ticket](https://support.bluebyte.biz/). If you need help, include the task build, source file type and any error message in your ticket.

[Email support](mailto:support@bluebytesystemsinc.zohodesk.com) · [Troubleshooting and FAQ](pdmpublisherfaq.md)
