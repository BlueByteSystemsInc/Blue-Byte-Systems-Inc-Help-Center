---
title: Publish Inventor Files | PDMPublisher PDM Task
description: Publish Inventor parts, assemblies, references and drawings from SOLIDWORKS PDM.
ms.date: 12/18/2026
ms.topic: how-to
---

# Publish Inventor Files

The PDM task supports Inventor parts (.ipt), assemblies (.iam) and drawings (.idw and Inventor .dwg).

## Set up the task

1. [Update the PDM task using PDMDeploy](pdmpublisher-task-updater.md).
2. Install and activate Autodesk Inventor on each task host, and confirm that the task account can open your files in Inventor.
3. Open the task's **Publish** page in PDM Administration.
4. Under **Run this task on these file types**, enable the Inventor inputs you need; existing tasks keep their saved selection.
5. Select **File Formats**, **Export Location** and **Filename**, then review the **Inventor** settings below.
6. Make the source documents and required references available locally on the task host, then run a test publish.

Inventor DWG inputs must be drawings created by Inventor; ordinary AutoCAD DWG inputs are not supported by this publishing route. The task uses a separate Inventor session and closes source documents without saving changes.

## Output formats

Available formats depend on the source document, Inventor version and installed translators. Unsupported selections produce an error for that output; other successful outputs are retained.

| Source | Output examples |
| --- | --- |
| IPT parts and IAM assemblies | STEP, compressed STEP, IGES, SAT, Parasolid, DWF, DWFx, CATIA V5, JT, OBJ, STL, glTF, GLB, USDZ and 3D PDF, where supported by the installed translator. |
| IPT parts | Native IPT copies and sheet metal flat pattern DXF. |
| IAM assemblies | Native IAM copies with optional component packaging. |
| IDW and Inventor DWG drawings | PDF, DWG, DXF, DWF, DWFx and native IDW copies. |
| Models and drawings | BMP, GIF, JPEG, PNG and TIFF images. |

Use distinct names or folders when model, drawing, ordinary PDF and 3D PDF outputs could share a path. Conflicting outputs are reported instead of overwriting each other. OBJ material files and glTF buffers are saved with their main output.

## Inventor settings

These settings are on the **Publish** page under **Inventor**.

| Setting | What it controls | Default |
| --- | --- | --- |
| Image width (pixels) | Image width, from 16 to 16384 pixels. | 1600 |
| Image height (pixels) | Image height, from 16 to 16384 pixels. | 1200 |
| PDF resolution (DPI) | Drawing PDF vector resolution, from 72 to 4800 DPI. | 400 |
| STEP protocol (2 = AP203, 4 = AP214, 5 = AP242) | STEP export standard. | 4, or AP214 |
| Create missing sheet metal flat patterns | Temporarily unfolds a sheet metal part when its DXF needs a flat pattern. | Enabled |
| Include component files with native assembly exports | Copies the components needed by an exported IAM and redirects references to those copies. | Enabled |

The shared black and white PDF setting also applies. Other translator preferences use Inventor defaults; settings specific to SOLIDWORKS do not control Inventor exports.

## Assemblies and references

Enable **Export affected document** to publish the assembly itself. Enable **Export references to file formats individually** to also publish its parts and nested subassemblies in the selected formats.

References and quantities come from Inventor's structured BOM in the selected assembly model state, including phantom component promotion. This route does not use the SOLIDWORKS PDM BOM Template setting. Reference components and virtual items without files are not exported individually.

Task conditions apply to individual components, including the setting to skip children when a subassembly fails its conditions. Individual component exports require files in the vault. Required missing references are reported as errors.

When drawing formats are selected, the task looks for IDW or Inventor DWG drawings with the same name beside each model. **Search PDM for drawings** also checks PDM where used references.

### Native assembly packages

With **Include component files with native assembly exports** enabled, an IAM export includes an adjacent references folder containing component copies. Keep the IAM and this folder together when moving or sharing the package. Disabling the option creates only the IAM copy.

## Model states and solid bodies

**Export all configurations or model states** publishes each matching model state and adds its name to the output filename. Configuration include and exclude filters also match model state names. Otherwise the saved or explicitly selected state is used. Assembly reference discovery uses the selected assembly model state.

**Split bodies** exports each solid body in a part separately. These copies contain geometry without the original feature history or sheet metal definition. SOLIDWORKS cut list grouping does not apply.

## Drawings and annotations

Use [Sheets to export](pdmpublisher-options/sheets-to-export.md) to choose drawing sheets. With **Sheets matching name**, the task reports an error if nothing matches. With **Exclude sheets matching name**, it keeps every sheet that does not match and reports an error if none remain. Image exports create one file per selected sheet and include sheet names when multiple sheets are selected.

Enabled text notes, watermarks and QR images use the task's annotation settings and placeholders. The source drawing is not saved with these additions. Drawing DXF exports do not require a sheet metal model.

## Sheet metal

Part DXF requires an Inventor sheet metal part. Enable **Create missing sheet metal flat patterns** to create the flat pattern temporarily when needed, without saving it into the source part.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Inventor cannot open the source | Confirm the installation, task account access and local source copy on the task host. |
| Missing component | Make the required reference available locally and confirm the assembly opens correctly in Inventor. |
| Unsupported output | Check that the source type and installed translator support the format. |
| No drawing sheets match | Review the sheet selection and evaluated sheet name pattern. |
| Output filename conflict | Give each model state, body, drawing and output type a unique destination. |

See [File Formats](pdmpublisher-options/file-formats.md), [Options](options.md) and [PDM Task Release Notes](pdmpublisher-task-release-notes.md).
