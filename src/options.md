---
title: Options | PDMPublisher | SOLIDWORKS PDM
description: Short reference for every PDMPublisher task setup option available in SOLIDWORKS PDM Professional.
ms.date: 12/18/2026
ms.topic: conceptual
---

# Options Task Page

The **Options** task page controls where PDMPublisher writes exported files, which formats are created, how PDFs are merged, and how the PDM task behaves when it runs.

> [!IMPORTANT]
> This is the **PDM task** Options page. Settings shared with the SOLIDWORKS add-in use the same detail pages and identify their product-specific behavior. See [PDM Task vs SOLIDWORKS Add-in](pdmpublisher-product-differences.md).

![PDM task Publish settings with the optional second export location](/images/pdmpublisher/screenshots/task-publish-output.png)

Use **Pop out...** for a resizable editor. Counts beside settings show how many items are configured.

## Share task settings using a PIN

Use **Export PIN...** and **Import PIN...** to copy PDMPublisher settings between tasks without manually transferring a settings file. Both operations require an internet connection.

### Export a PIN

1. Open the source task in SOLIDWORKS PDM Administration and select **Publish**.
2. Click the arrow beside **Export...**, then select **Export PIN...**.

![Export menu with Export PIN selected](../images/pdmpublisher/screenshots/task-export-pin-menu.png)

3. Wait for the settings to upload. The **Task settings PIN** dialog displays a six digit PIN.
4. Select and copy the PIN, then click **OK** to close the dialog. Share the PIN with the person who will import the settings.

![Task settings PIN dialog displaying an example PIN](../images/pdmpublisher/screenshots/task-export-pin-dialog.png)

The PIN shown above is an example. Generate a new PIN for your own settings. PINs expire according to the sharing service's retention settings. Anyone with a valid PIN can download its settings, so share it only with the intended recipient.

### Import a PIN

1. Open the destination task in SOLIDWORKS PDM Administration and select **Publish**.
2. Click the arrow beside **Import...**, then select **Import PIN...**.
3. Enter the PIN in **Import task settings PIN** and click **OK**.

![Import task settings PIN dialog](../images/pdmpublisher/screenshots/task-import-pin-dialog.png)

4. Review the imported settings, especially output folders, filenames, file formats, scheduled files, and integrations.
5. Click **OK** in the task properties window to save the task.

Import replaces the PDMPublisher settings in the open editor. Export the destination task's current settings first if you want a backup. The bundle includes publishing options, annotations, conditions, scheduled items, and integration settings. It does not transfer PDM's execution method, scheduling, permissions, or notification pages. Connector credentials and connector DLLs are not transferred; configure the required connections on the destination task host.

These PINs contain PDM task settings. Import them into the PDM task editor. Scheduled file paths must resolve in the destination vault.

### If sharing fails

The error dialog identifies the operation and stage, explains the issue, and provides technical details. Use **Copy details** when contacting support. For a transfer without the online service, use **Export profile...** and **Import profile...** to save and open a settings file.

## Inventor publishing

The PDM task supports IPT parts, IAM assemblies, and IDW or Inventor DWG drawings. Enable the required inputs under **Run this task on these file types** and install Inventor on the task host.

The **Inventor** section controls image width and height, PDF resolution, STEP protocol, automatic flat pattern creation and component packaging for native assemblies. See [Publish Inventor Files](pdmpublisher-inventor.md) for setup, defaults, supported outputs, model states, drawing sheets and annotations.

## Recommended First Setup

Review these settings before saving a new task:

- [Export Location](pdmpublisher-options/export-location.md)
- [Filename](pdmpublisher-options/filename.md)
- [File Formats](pdmpublisher-options/file-formats.md)
- [Use this version of SOLIDWORKS](pdmpublisher-options/use-this-version-of-solidworks.md)
- [Template](pdmpublisher-options/template.md), when processing assemblies or quantities
- [Vault Activity Logs](pdmpublisher-options/turn-on-activity-tracking.md), when testing a new task

## Output

| Setting | Summary | Details |
|---|---|---|
| Export Location | Destination folder or dynamic path pattern for generated files. | [Open](pdmpublisher-options/export-location.md) |
| Export to a second location | Copies outputs to an additional folder using the same placeholder editor. | [Open](pdmpublisher-options/export-location.md#second-export-location) |
| Filename | Output filename pattern. Use variables to keep exported files unique. | [Open](pdmpublisher-options/filename.md) |
| File Formats | Select one or more export formats such as PDF, DXF, DWG, STEP, eDrawings, 3MF, IFC, and others. | [Open](pdmpublisher-options/file-formats.md) |
| Use @ Tab to Evaluate Paths | Allows the `@` configuration tab to resolve variables used in the export path or filename. | [Open](pdmpublisher-options/use-at-tab-to-evaluate-paths.md) |
| Create Reference from Destination File to Source File | Creates a PDM reference from the exported file back to the source file. | [Open](pdmpublisher-options/create-reference-from-destination-file-to-source-file.md) |
| Delete Duplicates Outside the Destination Folder | Removes duplicate output files outside the destination folder. | [Open](pdmpublisher-options/delete-duplicates-outside-destination-folder.md) |
| Map Variables Between Source and Destination File | Copies mapped metadata from the source file to the generated output file. | [Open](pdmpublisher-options/map-variables-between-source-and-destination-file.md) |

## Export Behavior

| Setting | Summary | Details |
|---|---|---|
| Export affected document | Exports the top-level file that triggered the task. | [Open](pdmpublisher-options/export-active-document.md) |
| Export references to file formats individually | Exports referenced documents as separate output files. | [Open](pdmpublisher-options/export-references-individually.md) |
| Export all configurations or model states | Processes matching SOLIDWORKS configurations or Inventor model states. | [Open](pdmpublisher-options/convert-multiple-configurations.md) |
| Ask user to select configuration on startup | Lets the user select configurations from each input part and assembly before publishing. | [Open](pdmpublisher-options/ask-user-to-select-configuration-on-startup.md) |
| Review files before publishing on task launch | Prompts the user to choose files, references, and formats at launch. | [Open](pdmpublisher-options/ask-user-to-specify-files-on-task-launch.md) |
| Archive all exported documents (.zip) | Creates a ZIP package containing the exported files. | [Open](pdmpublisher-options/archive-all-exported-documents.md) |
| Export sheet metal parts to DXF or DWG | Choose a flat pattern, a planar face, selected contours or model views. | [Open](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md) |
| Split Bodies | Saves multi-body parts as separate body files. | [Open](pdmpublisher-options/split-bodies.md) |
| Use Microsoft Print To PDF to save PDFs | Uses the Windows PDF printer path for PDF creation. | [Open](pdmpublisher-options/use-microsoft-print-to-pdf.md) |

## PDF

| Setting | Summary | Details |
|---|---|---|
| Merge exported PDFs into one master PDF | Combines PDF outputs into one master PDF. | [Open](pdmpublisher-options/merge-exported-pdfs.md) |
| Add table of content to merged PDF | Inserts a generated table of contents into the merged PDF. | [Open](pdmpublisher-options/add-table-of-content-to-merged-pdf.md) |
| Table columns | Controls the columns shown on the generated PDF table of contents. | [Open](pdmpublisher-options/table-columns.md) |
| PDF bookmarks | Defines bookmark text for merged PDFs. | [Open](pdmpublisher-options/pdf-bookmarks.md) |

## Drawing Sheets

### Export referenced models from drawings

![Task drawing settings with separate referenced model formats](/images/pdmpublisher/screenshots/task-reference-formats.png)

Enable **Export referenced models from drawings**, then choose **Referenced model formats** beneath the checkbox. These formats apply to the referenced parts and assemblies, independently of **File Formats**.

| Selection | Output |
|---|---|
| File Formats: PDF | Drawing PDF |
| Referenced model formats: HTML, STEP, PNG | Model HTML, STEP and PNG |

The task skips unsupported formats. You can use [sheet metal export](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md) without selecting a model format.

The task prefers the drawing view's configuration, then the PDM reference configuration. Blank values and `@` resolve to **Default**, or the first real model configuration. A missing named configuration is reported. Repeated views of the same model/configuration export once per drawing; components inside a referenced assembly are not recursively exported.

Outputs use the drawing's folder rules and the model's filename template. Include `(ConfigurationName)` when exporting different configurations. Released-only checks still apply.

### Sheet selection

Click the circular ? beside a Publish section to open its help page. Under Drawing Sheets, choose Exclude sheets matching name to omit covers or internal notes. [See pattern examples](pdmpublisher-options/sheet-name-pattern.md#exclude-sheets-matching-name).

| Setting | Summary | Details |
|---|---|---|
| Sheets to export | Choose all drawing sheets, include matching sheets or exclude matching sheets. | [Open](pdmpublisher-options/sheets-to-export.md) |
| Sheet name pattern | Use a name or wildcard pattern to include or exclude sheets. | [Open](pdmpublisher-options/sheet-name-pattern.md) |

## PDM and SOLIDWORKS

| Setting | Summary | Details |
|---|---|---|
| Work with latest version | Forces PDM to get the latest file version before publishing. | [Open](pdmpublisher-options/work-with-latest-version.md) |
| Quick view mode (Drawings Only) | Opens drawings in quick view mode where supported. | [Open](pdmpublisher-options/quick-view-mode.md) |
| Use search to locate drawings | Uses PDM search behavior when drawings are not beside the model. | [Open](pdmpublisher-options/use-pdm-search-to-locate-drawings.md) |
| Use this version of SOLIDWORKS | Selects which installed SOLIDWORKS version should run the task. | [Open](pdmpublisher-options/use-this-version-of-solidworks.md) |
| Hide Task in File Explorer | Select to remove the command from the File Explorer Tasks menu, or clear to restore it, then save the task. | [Open](pdmpublisher-options/hide-task-in-file-explorer.md) |

## BOM, Activity Logs, and Advanced

| Setting | Summary | Details |
|---|---|---|
| Template | Selects the BOM template/layout used for quantity-aware output. | [Open](pdmpublisher-options/template.md) |
| Calculation method | Chooses how references are calculated for BOM and quantity evaluation. | [Open](pdmpublisher-options/calculation-method.md) |
| Use drawing-derived BOM | Uses the first named BOM saved on the associated assembly drawing, with the configured calculated BOM as a fallback. | [Open](pdmpublisher-options/use-drawing-derived-bom.md) |
| Vault Activity Logs | Creates detailed logs in the configured vault folder when publishing starts. | [Open](pdmpublisher-options/turn-on-activity-tracking.md) |
| Server-Synced Activity Logs | Sends activity logs to the server for future support review. | [Open](pdmpublisher-options/server-synced-activity-logs.md) |
| Log Folder (Vault Only) | PDM vault folder where logs are stored. | [Open](pdmpublisher-options/log-folder-vault-only.md) |
| Ignore sub-assemblies children when condition checks fail | Prevents children of failed sub-assemblies from being processed. | [Open](pdmpublisher-options/ignore-sub-assembly-children-when-condition-checks-fail.md) |

## Related Pages

- [Annotations Task Page](annotations.md)
- [Conditions Task Page](conditions.md)
- [Scheduled Items Task Page](scheduleditems.md)
- [Integrations Task Page](task-integrations.md)

## Task input file types

At the bottom of **Publish**, use **Run this task on these file types** to choose which input files the task processes.

- Select **Part (.sldprt)**, **Assembly (.sldasm)**, and **Drawing (.slddrw)** using their checkboxes. All three are selected by default.
- Choose **Add more extensions…** to enter additional extensions, such as `.docx` or `.xlsx`. The count appears beneath the button. Apply saves the list; Cancel keeps the previous list.
- Leave all three checkboxes unchecked and remove all additional extensions to allow **all file types**. This removes the input filter; it does not add support for new converters.

The filter applies to selected or scheduled task input files. It does not select output formats or restrict which referenced documents are exported. Input-extension choices are included when task settings are exported and imported.

For an interactive launch, if no selected files match the configured extensions, the task is canceled before it enters the queue. The execution host also checks the filter when processing inputs, including scheduled items. Canceling the file-selection dialog cancels the launch.

## Task timeout

Under **Publish → Task limits**, set **Task timeout (minutes)**. The default is **20 minutes**; enter a value from **1 to 1440**.

The limit covers all selected inputs together. When it expires, the task is marked **Failed**, the timeout is logged, and task-owned SOLIDWORKS processes are stopped. Outputs already created are retained.

![Task timeout setting with the default of 20 minutes](/images/pdmpublisher/screenshots/task-timeout-settings.png)

## Multiple selected files

When a workflow passes several files to one task, each eligible file gets its own publishing pass, in the order supplied. Parts, assemblies and drawings follow their usual export settings. Each pass uses its own references and output paths. An explicit task-wide configuration applies to every file. Otherwise each file uses its own configuration.

One log covers the whole task. It starts with a count such as `Processing 3 of 4 input files.` and identifies each eligible file as `Task input 1/3`, `2/3` or `3/3`. Failed inputs or exports mark the task as failed. Cancellation, timeout or loss of the SOLIDWORKS connection can stop the remaining files.

PDF merging and ZIP creation run separately for each input. See [Merge exported PDFs](pdmpublisher-options/merge-exported-pdfs.md) for an example with multiple assemblies.

## Use latest released versions only

Enable **Use latest permitted states** to choose versions using the state names in **Affected states…**. The count beside the button shows how many entries are selected.

Type a state name or part of a name, then add it to the list. Suggestions load in the background from the vault's workflows; you can type and add an entry while they load. Use **X** to remove an entry. Matching ignores capitalization and accepts any listed entry. The default is `Released`, which also matches `Chassis Released` and `Unreleased`; choose your text carefully.

If the current state matches, the task uses the latest version. Otherwise, it searches history for the most recent version that entered a matching state. The log records the selection. This overrides **Work with latest version** and the BOM version selection.

![Permitted-state controls in the Publish settings](/images/pdmpublisher/screenshots/task-permitted-state-settings.png)

![Affected states dialog with editable state text and removable entries](/images/pdmpublisher/screenshots/task-affected-states.png)

Choose **Reference settings…** beside the checkbox. The count shows how many options are enabled. All five start checked. The three **Skip** options are always enabled; reference failures cannot be made fatal. **OK** saves changes to the remaining options and **Cancel** keeps the previous settings.

![Released-reference settings dialog](/images/pdmpublisher/screenshots/task-released-reference-dialog.png)

| Setting | When checked |
|---|---|
| Skip references outside the vault | Omit confirmed external files that cannot have a PDM Released version. |
| Skip references with no permitted version | Omit references with neither a qualifying current state nor a Released version in history. |
| Skip references that cannot be cached | Omit references whose Released copy cannot be retrieved or verified, including access-denied and file-not-found failures. |
| Ignore virtual components and cut-list items | Keep embedded content with its parent without checking it independently. |
| Ignore part dependencies | Check the parent `.SLDPRT` without independently checking or replacing its file dependencies, regardless of extension (including STEP). Assembly and drawing references still follow normal checks. |

Unchecking either **Ignore** option enables independent checks for those references. If a reference cannot be verified, it is omitted and the reason is logged. PDM reference types determine embedded content; names such as `Sheet<1>` do not.

<a id="references-that-cannot-be-cached"></a>

### Reference failures and omissions

The same rules apply to references discovered by SOLIDWORKS that were missing from the PDM reference list. External files, such as a Toolbox bolt outside the vault, are excluded from the temporary publishing copy without automatically omitting their parent assembly. Newly discovered vault files go through Released-version selection and caching; the task closes its SOLIDWORKS session before updating the cache.

A reference that cannot be checked, cached, or isolated is reported as **Omitted**, with its filename and the reason in the task log. Exclusion failures include the child path and underlying reason; if SOLIDWORKS provides no detailed error, the log says so. Other safe outputs continue. This includes missing files, access-denied errors, unreadable history, and references with no Released version.

Omissions flow **downward only**: an omitted file can exclude descendants used only by that branch, but does not automatically omit its parent assembly or drawing. Shared descendants remain eligible through another retained branch, and independently selected files retain their own output eligibility.

The task excludes a failed child from the parent's temporary publishing copy and verifies the replacement. A parent is omitted only if its own preparation or verification fails, not simply because a child was omitted. Original files remain unchanged.

A selected top-level document without a Released version still fails validation. If its Released copy cannot be cached or prepared safely, that output is omitted. Unrelated export or task errors can still fail the task.

### Troubleshooting reference checks

**Cannot safely identify released reference** means the SOLIDWORKS dependency could not be matched uniquely to a child of the current parent. The task checks full paths, historical PDM reference paths, and unique filenames. If no known child matches, it looks up the discovered path in PDM and applies the reference rules above. An unmatched path is not automatically treated as outside the vault. Omitted children remain available for this lookup. If both `Bracket.SLDPRT` and `Bracket.SLDASM` match, the affected output is omitted and the log identifies the parent and candidate paths/IDs instead of guessing. A part and assembly sharing a base name are valid when the reference includes its extension.

A message such as **Cannot inspect a child reference for released-only publishing** does not mean that the named parent file is unreleased. Read the child details in the task log: name, referenced-as value, found path, file/folder IDs, referenced version, and PDM file type. The log also identifies the parent and the selected Released version.

Include the task log when requesting support.
See [Task log filenames and retries](pdmpublisher-options/log-folder-vault-only.md#task-log-filenames-and-retries) for log naming and how repeated runs replace previous log contents.

