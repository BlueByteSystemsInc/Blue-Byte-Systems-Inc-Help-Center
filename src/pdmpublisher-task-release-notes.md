---
title: PDM Task Release Notes | PDMPublisher
description: Release history for the PDMPublisher PDM Task.
ms.date: 12/19/2026
ms.topic: reference
---

# PDM Task Release Notes

For the other product, see [SOLIDWORKS add-in release notes](pdmpublishersolidworks-release-notes.md).

## 2026.11.56 (Preview)

* Use [Assistant](pdmpublisher-assistant.md) to check settings and file access before publishing.
* Select a result for an explanation or use Fix to correct PDF and flat pattern settings.

## 2026.11.55

* [Use placeholders such as Vault root folder in the sheet metal mapping file path](pdmpublisher-options/sheet-metal-custom-mapping-file.md).

## 2026.11.54

[Download the CEX for manual installation](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261154)

* [Export sheet metal flat patterns, faces and model views](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md) to DXF or DWG.
* Choose DXF to export just the outline or the inner cutouts, or to flip an axis.
* Save each body or view in a separate file.
* If SOLIDWORKS 2026 reports a DWG export failure, try DXF.

## 2026.11.52

* [Exclude drawing sheets by name](pdmpublisher-options/sheet-name-pattern.md#exclude-sheets-matching-name) or use wildcards to skip several sheets at once.
* Click the **?** beside a [Publish settings section](options.md#sheet-selection) to open its help page.

## 2026.11.51

*Applies to the **PDM Task** (build 20261151). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261151).*

* [Update PDMPublisher](pdmpublisher-task-updater.md#install-an-update) from PDM Administration without losing your task settings.
* Update notices appear when you launch a task and close after 20 seconds.
* [Choose which users and groups receive notices](pdmpublisher-task-updater.md#choose-who-receives-notifications) or turn them off for yourself.
* Red messages tell you when to close SOLIDWORKS, sign in or close the updater.

## 2026.11.45

*Applies to the **PDM Task** (build 20261145). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261145).*

* Fixed [Hide Task in File Explorer](pdmpublisher-options/hide-task-in-file-explorer.md) so saving the task removes its existing command from the Tasks menu.

## 2026.11.44

*Applies to the **PDM Task** (build 20261144). Use [PDMDeploy](pdmpublisher-task-updater.md) to install the supplied update package.*

* Fixed an error that could prevent the file review window from opening before publishing.

## 2026.11.43

*Applies to the **PDM Task** (build 20261143); also included in version 20261144.*

* Added Inventor model state filters and separate solid body exports.
* Added publishing for Inventor DWG drawings.
* Added Inventor drawing sheet selection, text notes, watermarks and QR images.
* Added Inventor image size, PDF resolution and STEP format settings.
* Added automatic sheet metal unfolding and native assembly packages with component files.
* Added individual exports for Inventor assembly components and their associated drawings.

[Publishing Inventor files](pdmpublisher-inventor.md)

## 2026.11.42

*Applies to the **PDM Task** (build 20261142); also included in version 20261144.*

* Added publishing for Inventor IAM assemblies.

## 2026.11.41

*Applies to the **PDM Task** (build 20261141); also included in version 20261144.*

* Added publishing for Inventor IDW drawings.

## 2026.11.40

*Applies to the **PDM Task** (build 20261140); also included in version 20261144.*

* Added publishing for Inventor IPT parts using Inventor installed on the task host.

## 2026.11.39

*Applies to the **PDM Task** (build 20261139). [Download version 20261139 from the Download Center](https://u.pcloud.link/publink/show?code=kZJUQl5ZO9qruzc2wqROzHc3xCUpHyNRGqYX).*

* Fixed connection errors when sharing or importing task settings using a PIN.

## 2026.11.38

*Applies to the **PDM Task** (build 20261138); also included in version 20261139.*

* Added clearer error messages and suggested next steps when PIN sharing fails.
* Added **Copy details** to help you send error information to support.

## 2026.11.37

*Applies to the **PDM Task** (build 20261137). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261137).*

- Successfully retried outputs now show **Saved after recovery**, without counting the earlier attempts as errors.
- The report shows a **Recovered** count. Outputs that still fail after retries remain failures.
- Retry and restart details remain in the task log for troubleshooting.

[Understanding the task report](pdmpublisher_task_details.md#recovered-retries)

## 2026.11.36

*Applies to the **PDM Task** (build 20261136). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261136).*

- Fixed a file-lock issue that could prevent check-in after variable mapping.
- Improved cleanup after reading variables and evaluating conditions, including when an error occurs.
- Disabled automatic opening of PDFs after native PDF and 3D PDF export.

## 2026.11.35

*Applies to the **PDM Task** (build 20261135). The updated CEX download is not yet published.*

- Changed the component-loading error title to **PDMPublisher could not load**.
- Extended the recovery dialog to component-loading errors in File Explorer commands as well as PDM Administration.
- Updated the support email to describe the error in either application.

## 2026.11.34

*Applies to the **PDM Task** (build 20261134). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261134).*

- Updating an existing exported file checks out only that file, without checking out its references.
- Skips the open-file precheck during checkout. Files that cannot be updated still report an error.
- Added **Restart PDM** and **Ignore** when task settings cannot load a required component.
- Added **Send email** to prepare a support email with the error details attached as a text file.

[Updating existing exports](pdmpublisher-options/filename.md#existing-files-in-pdm)

## 2026.11.33

*Applies to the **PDM Task** (build 20261133). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261133).*

- Updated how published files are added to PDM.
- Improved logging when a file cannot be added.
- Avoids retrying files that PDM has already added successfully.

## 2026.11.32

*Applies to the **PDM Task** (build 20261132). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex).*

Added diagnostics on the **first failed attempt to add each output file to PDM**:

- **Paths and accounts:** logs the source and destination paths, the Windows account running the task, and the logged-in PDM user.
- **File locks:** checks the source and destination with Windows Restart Manager and logs detected application names, process IDs, and process owners where available. No detected process is not proof that the file is unlocked.
- **Permissions:** checks the PDM user's Add file permission on the destination folder, including inherited group rights. Tests Windows write access using a uniquely named temporary file and removes it afterward; any cleanup failure is logged with the probe path.

Unavailable or blocked checks report **Could not verify** with the reason instead of assuming access is allowed or the file is unlocked. Diagnostics run once per failed output to avoid repeating them on every retry. Existing retry, SOLIDWORKS recovery, and final failure behavior are unchanged; these checks do not introduce process termination or change permissions.

## 2026.11.31

*Applies to the **PDM Task** (build 20261131). [Download the CEX for manual deployment](https://docs.bluebyte.biz/downloads/PDMPublisher.cex).*

- Drawing reference-loading and rebuild problems are logged as warnings. The task continues preparing the remaining views and sheets, then attempts PDF output.
- These preparation warnings do not fail the task. Actual PDF export or printing failures still report errors.
- Applies to both native PDF export and Microsoft Print to PDF. Review the PDF when warnings occur, because unresolved references or rebuild problems can leave stale content.

[Drawing PDF preparation](pdmpublisher-options/use-microsoft-print-to-pdf.md#drawing-preparation-before-pdf-output)

## 2026.11.30

*Applies to the **PDM Task** — build 20261130. Built for manual deployment; an updated public download is not yet published.*

- Before native PDF export or Microsoft Print to PDF, the task loads missing drawing-view models, resolves lightweight views, and forces a rebuild of each selected sheet.
- If a referenced model cannot be resolved or a sheet cannot be rebuilt, the task logs a warning and continues creating the PDF. Preparation warnings do not fail the task; actual PDF export or printing errors still report failure. The task restores the original active sheet after preparation.
- Preparation uses the existing local references and PDM version-selection settings; it does not independently request newer vault versions.

[Drawing PDF preparation](pdmpublisher-options/use-microsoft-print-to-pdf.md#drawing-preparation-before-pdf-output)

## 2026.11.29

*Applies to the **PDM Task** — build 20261129.*

- Added **Black-and-white PDF**, unchecked by default, under **Publish → PDF output**. Supports native PDF export and Microsoft Print To PDF, restoring the previous color setting after the operation.
- Added searchable **Source** and **Destination** dropdowns to variable mapping. Search matches any part of a name without regard to capitalization; select a result with a click or Enter, or use Escape to retain the existing mapping.
- Added icons for PDM variables, Free Text, and built-in properties, a green Add Mapping button icon, and instructions at the bottom of the mapping dialog.
- Changed **PDM Variables** in the placeholder menu to open a separate search dialog with an **Insert** button, regardless of the number of variables.
- Expanded **Get latest version** logging with local and vault versions for the parent and references, missing or outdated local copies, and cache request results. Caching behavior is unchanged: when the parent is already current, this step does not refresh its references, and the log now states that explicitly.

[Black-and-white PDF](pdmpublisher-options/black-and-white-pdf.md) · [Variable mapping and search](pdmpublisher-options/map-variables-between-source-and-destination-file.md) · [Placeholder search](pdmpublisherspecialvariable.md#search-pdm-variable-placeholders)

## 2026.11.28

*Applies to the **PDM Task** — includes changes from task builds 2026.11.22–2026.11.28.*

- Added Characters (FolderName) placeholders for the first 1 to 5 characters of the containing folder name.
- Updated connector catalog downloads to use TLS 1.2 and removed the manual Add connection button.
- Removed the default window icons from the connector catalog and connection settings dialogs.
- Removed the task's Update PDMPublisher menu and bundled updater. Use PDMDeploy or import a CEX file to update the task.

[Updating the task](pdmpublisher-task-updater.md) · [Folder name placeholders](pdmpublisherspecialvariable.md#characters-foldername)

## 2026.11.21

*Applies to the **PDM Task** — includes changes from task builds 2026.11.18–2026.11.21.*

- Added Update PDMPublisher to the add-in's PDM Administration menu.
- Includes the standalone updater in the task package, with update details and a link to release notes.
- Uses the PDMDeploy installation sequence with current-user registration.

[Download PDMPublisher.cex](https://docs.bluebyte.biz/downloads/PDMPublisher.cex) · [Updating the task](pdmpublisher-task-updater.md)

## 2026.11.17

*Applies to the **PDM Task***

- Added searchable configuration checkboxes for all selected parts and assemblies, with SOLIDWORKS icons and filenames.
- Processes each selected file/configuration pair in one task with a combined log.
- Added a collapsible quantity multiplier section for the BOMQuantity placeholder.

[Configuration selection](pdmpublisher-options/ask-user-to-select-configuration-on-startup.md)

## 2026.11.15

*Applies to the **PDM Task***

- Added an optional second export location with the same placeholder editor and folder browser as the primary location.
- Copies exported files, merged PDFs, and ZIP archives to the second destination without exporting them again.
- Preserves both intended copies during duplicate cleanup and avoids duplicate writes when the destinations match.

[Second export location](pdmpublisher-options/export-location.md#second-export-location)

## 2026.11.14

*Applies to the **PDM Task***

- Added Characters (FileName) to the placeholder menu, with choices for the first 1 to 5 characters of the filename without its extension. Shorter names return all available characters.

[Download PDMPublisher.cex](https://docs.bluebyte.biz/downloads/PDMPublisher.cex) · [Filename character placeholders](pdmpublisherspecialvariable.md#characters-filename)

## 2026.10.29

*Applies to the **PDM Task***

- Unified saved-settings lookup between PDM Administration and task execution. Saving also updates the legacy entry for older task hosts.
- Added startup logging of the settings source, PDF merge setting, and individual reference export setting. Reopen and save the task after upgrading, then launch a fresh instance.

## 2026.10.28

*Applies to the **PDM Task***

- Drawing model exports prefer SOLIDWORKS drawing-view configurations, then PDM configuration, then `@`.
- Released-state matching now accepts any state name containing `Released`, ignoring case, including `Pre-Released` and `Unreleased`.
- Part-to-part dependencies skip independent release checking and caching; assembly components remain validated.
- Hardened task-editor resize handling during opening and closing.
- Task Details can find logs by their instance GUID when saved links are unavailable.

## Drawing model exports and reference matching

*Applies to the **PDM Task***

- Added [Export referenced models from drawings](options.md#export-referenced-models-from-drawings), off by default, with explanatory text beneath the checkbox. Selected 3D formats and enabled part flat-pattern exports use the drawing's referenced configurations and folder rules.
- Released-reference matching now uses the current parent's historical children, including omitted references. Missing extensions resolve only when the child can be identified uniquely; ambiguous errors list the candidates.

## 2026.10.25

*Applies to the **PDM Task***

- Applying font styles to an annotation preserves newly entered text and SQL filename placeholders. SQL query and connection settings survive saving and reopening.

## 2026.10.24

*Applies to the **PDM Task***

- [Cache failures for referenced files](options.md#references-that-cannot-be-cached) are reported as **Omitted** and suppressed in temporary publishing copies. Main selected inputs still must cache successfully.
- Removed omitted files from exports and recalculated retained BOM quantities; shared dependencies remain available through retained branches.
- HRESULT errors use the vault's readable error message. Error locations show only a source filename and line number, without full stack traces.
- [Log filenames](pdmpublisher-options/log-folder-vault-only.md#task-log-filenames-and-retries) use affected document names and the task GUID, with invalid characters removed. Each run clears the prior log text.
- PDM add-in version: `20261024`; assembly version: `2026.10.24.0`.

## 2026.10.23
*Applies to the **PDM Task** — includes changes from task builds 2026.10.19–2026.10.23.*

- Added [task input extension filters](options.md#task-input-file-types), with Part, Assembly, and Drawing checkboxes and an additional-extension dialog. An empty selection allows all file types.
- Cancel interactive launches before queueing when no selected files match. Fixed launch cancellation being overwritten.
- [Released-only publishing](options.md#use-latest-released-versions-only) now identifies cut-list items and virtual components by PDM reference type and skips their independent release checks and caching.
- Reference failures identify the child reference, paths, IDs, type, and the parent's selected Released version instead of incorrectly implying that the parent is unreleased.
- PDM add-in version: `20261023`; assembly version: `2026.10.23.0`.

## 2026.10.18
*Applies to the **PDM Task***

- Updated the PDM add-in and maintenance entitlement version to `20261018`. The corresponding assembly version is `2026.10.18.0`.
- Added activation support for the **PDMPublisher (Trial)** product name while keeping PDM Task and SOLIDWORKS add-in licenses separate.
- Sorted output formats alphabetically in task setup and task-launch format selection.

## 2026.09.33
*Applies to the **PDM Task***

- Rebuilt the [Task Details Log tab](pdmpublisher_task_details.md) as a structured report of saved outputs and failures. It shows totals, timestamps, destination files, PDM versions, source files, and the selected row's details. Existing task logs remain supported.
- Added **Cut-list item grouping** to [Split Bodies](pdmpublisher-options/split-bodies.md). Administrators can continue exporting every body or export one representative body for matching geometry and material in each cut-list item. Grouped filenames include the quantity per part; bodies that cannot be verified are exported separately.
- Fixed task-launch output-format selections and evaluated paths being replaced when publishing started.
- Improved resizing of the Publish and Integrations pages inside SOLIDWORKS PDM Administration.
- Fixed keyboard input in embedded Publish fields and inline annotation editing.
- Made the PDM Task deployment self-contained. Manual deployments must use the complete package, including `PDMPublisher.Merge.exe`, `PDMPublisher.TOC.exe`, their configuration files, and all packaged dependency DLLs.

## 2026.10.09

*Applies to the **PDM Task***

- Added an optional [Integrations task page](task-integrations.md) that can run a configured ERP connector after a successful PDM Task publish job.
- Rebuilt the PDM Task Options interface with a pop-out editor, clearer file-format selection, setting counts, and direct access to Annotations, Conditions, and Scheduled Items.
- Rebuilt the PDM Task annotation editor with direct placement, resizing, inline text editing, formatting, sheet selection, and light/dark theme support.
- Added separate flat-pattern DXF export for each sheet-metal body to the PDM Task.
- Improved the task-launch file and output-format selection dialog.
- Improved PDM Task license activation diagnostics and tied task licensing to the vault name.
- Fixed ERP connector catalog downloads by accepting the trusted legacy `pdmpublisher.com` upload URL through HTTPS and reporting clearer catalog errors.

## 2026.09.08
*Applies to **PDM Task***

- Added [Get latest revision only](/src/pdmpublisher-options/get-latest-revision-only.html). The task can publish the newest recorded PDM revision and the references saved with that revision instead of newer unrevised versions.
- Changed output-copy error handling. If one or more generated files cannot be copied to their destination, the task is now marked as failed instead of completed successfully.
- Added clearer copy-failure log messages with the temporary source path, destination path, and available error details.

## 2026.08.12
*Applies to **PDM Task***

- Fixed the SOLIDWORKS export preferences used when the task creates eDrawings Part (`.eprt`), eDrawings Assembly (`.easm`), and eDrawings Drawing (`.edrw`) files.
- The task now explicitly allows measurement and saves file properties and per-component file properties in supported eDrawings outputs instead of depending on the preferences previously stored on the task host.
- No PDMPublisher for SOLIDWORKS add-in behavior changed in this release. See [eDrawings Export Settings](/src/pdmpublisher-options/edrawings-export-settings.html).

## 2026.08.09

*Applies to the **PDM Task***

- Added **Use drawing-derived BOM**. The task can use the first named BOM saved on an assembly's associated drawing to determine references, configurations, and quantities. If the drawing or a usable derived BOM is unavailable, PDMPublisher falls back to the configured calculated BOM. See [Use Drawing-Derived BOM](/src/pdmpublisher-options/use-drawing-derived-bom.html).

- Changed drawing sheet matching so a multi-sheet drawing with no sheets matching the evaluated pattern exports all sheets instead of producing no sheet output.
- One-sheet drawings continue to export their only sheet without evaluating the sheet-name pattern. See [Sheet Name Pattern](/src/pdmpublisher-options/sheet-name-pattern.html).

## 2026.08.08

*Applies to the **PDM Task***

- Added **File Number** placeholders that return the first 3, 4, 5, or 6 digits from the first numeric sequence in a filename.
- Added **File Number Range** placeholders that group those 3-, 4-, 5-, or 6-digit values into numeric ranges.
- Organized the new placeholders into **File Number** and **File Number Range** groups in the `>...` placeholder menu. See [File Number Placeholders](/src/pdmpublisherspecialvariable.html#file-number-placeholders).

## 2026.08.07
*Applies to **PDM Task***
- Added optional Windows light and dark theme synchronization for PDMPublisher task setup pages. Administrators can turn synchronization on or off from **Add-ins > PDMPublisher > Theme settings...**. See [Theme Settings](/src/pdmpublisher-theme-settings.html).
- Added the `(FileNameNumberRange)` placeholder for organizing numeric filenames into ranges of 1,000. See [File Name Number Range](/src/pdmpublisherspecialvariable.html#file-name-number-range).
- Updated drawing sheet selection so a drawing with only one sheet exports that sheet without applying the sheet-name matching pattern. Sheet-name matching continues to apply to drawings with two or more sheets.

## 2026.08.06
*Applies to **PDM Task***
- Fixed a keyboard focus issue on the Conditions page so users can type in the Value and Configuration columns after adding a condition.
- Made the SOLIDWORKS PDM task setup dialog resizable. The PDMPublisher setup pages now expand with the dialog.

## 2026.08.05
*Applies to the **PDM Task***
- Added ACIS, 3D XML, VRML, VDAFS, CATIA Graphics, HCG, HOOPS HSF, Microsoft XAML, JPEG, TIF, Adobe Illustrator, and Adobe Photoshop export formats. See [File Formats](/src/pdmpublisher-options/file-formats.html).
- Added descriptive format names and Windows file-type icons to the File Formats selector and extension-specific export locations.
- Added visual icons to the BOM template and SOLIDWORKS version selectors.

## 2026.08.04
*Applies to **PDM Task***
- Added a drawing sheet mode selector to control which sheets are exported.
- Added a sheet name pattern field for export modes that filter drawing sheets by name.

## 2026.08.03
*Applies to **PDM Task***
- Improve path normalization, cleanup temp folder.
- Better UNC path handling.
- Add logic to delete temporary folder after successful task run, with error handling and warning message on failure.

## 2026.08.02

## 2026.08.01
*Applies to **PDM Task***
- Fixed bug when creating new tasks (Empty .net framework error dialog)

## 2026.07.27
*Applies to **PDM Task***
- Added (FolderName) for as a condition.

## 2026.07.18
*Applies to **PDM Task***
- Fixed issue related to PDM failing to add files during check-in (E_EDM_FILE_SHARE_ERROR: HResult 0x8004020B) 
- Fixed issue related to creating TOC table when the character '#' is used.

## 2026.06.21
*Applies to **PDM Task***
- Added an interactive task launch file selection dialog for tasks that ask users to specify files at launch.
- Added CSV import to the task launch dialog. PDMPublisher reads file names or paths from the CSV, searches the vault, and uses the first matching result while skipping duplicates.
- Added automatic assembly reference calculation in the launch dialog.
- Added view-only drawing rows under parts and assemblies. These rows are shown for review but are not passed to the task input list.
- Added launch-time file format selection, export location visibility, and an administration notice that explains task export settings are controlled from the SOLIDWORKS PDM Administration tool. See [Scheduled Items Task Page](/src/scheduleditems.html).

## 2026.06.20
*Applies to **PDM Task***
- Added the **Scheduled Items** setup page. This page lets administrators choose files that PDMPublisher should process when a scheduled task runs without selected files. See [here](/src/scheduleditems.html).
- Added support for exporting Parasolid binary files with the `x_b` extension.
- Updated Scheduled Items task-run handling and task details log lookup behavior.

## 2026.05.31
*Applies to the **PDM Task***
- Hot fix: PDF not printing due to split bodies.

## 2026.05.30

*Applies to the **PDM Task***

- Added a log page in the details tab. See [here](/src/pdmpublisher_task_details.html).
- Added support for splitting multi-body part. See [here](/src/options.html).
- Limited `u3d` extension to assemblies export only.
- Fixed a bug when clicking on Add Task in the administration tool under Task List. The task now asks the user to select which files to process:
![Addtask](/images/add_task.png)

## 2026.05.01
*Applies to **PDM Task***
- Improved retry count and wait time between retries during file checkin and file add.

## 2026.04.21
*Applies to **PDM Task***
- Added feature to suppress task commands in the tasks right-click menu in File Explorer. Setting is in options.

## 2026.04.17
*Applies to **PDM Task***
- Fixed issue related to sheet metal exports (views)

## 2026.04.12
*Applies to **PDM Task***
- Small bug fixes

## 2026.04.11
*Applies to **PDM Task***
- Fix bug when export location starts with `//`

## 2026.04.10
*Applies to **PDM Task***
- Added retry when adding files and checking files back into the vault.

## 2026.04.01
*Applies to **PDM Task***
- Added support for exporting views of sheet metal parts
- Added check-in retry
- Added extra logging to find when exported files are locked by other applications

## 2026.03.26
*Applies to **PDM Task***
- Add custom quantity multiplier when the user is asked the configuration on startup.
- Added Download Center menu item in the Administration tool under the add-in for when PDMDeploy is blocked. This will take you to the PDMPublisher download center.

## 2026.03.22
*Applies to the **PDM Task***
- Merge and TOC bugs fixes.
- Added support for exporting to `bmp`

## 2026.03.16
*Applies to **PDM Task*** 
- Added support for processing excel and word files to pdf 
- Added support for variable mapping between the destination file and the source file 
- Added support for creating a custom reference between the destination file and the source file 
- Added support for deleting duplicates outside the target destination
- Added support for the following extensions: `ifc`,`3mf`, `3dpdf` (pdf but for the parts and assemblies) 
- Minor bug fixes

## 2026.02.23
*Applies to the **PDM Task***
- Fixed bug when exporting flat pattern when `Convert Multiple Configurations` is enabled
- Added new option under Flat Pattern Settings to remove or add `-FlatPattern` to the dxf flat pattern filename.

## 2026.02.22
*Applies to the **PDM Task***
- Added support for filtering configurations to task enabled via the `Convert Multiple Configurations`
- Added support for the `3mf` extension for parts

## 2026-02-09 
*Applies to the **PDM Task***
- Started used seperator | instead of # (Caused issues with filenames containing #)
- Updated FAQ about merging PDFs error.
- Added `ConfigurationName` alias to conditions.

## 2026-01-17  
*Applies to the **PDM Task***
- Fixed  **outside diameter of countersink holes** when exporting **DXF flat patterns** bug.

## 2026-01-15  
*Applies to the **PDM Task***

- Added a new **Flat Pattern export setting** that removes the **outside diameter of countersink holes** when exporting **DXF flat patterns**: This helps produce cleaner DXFs for downstream manufacturing by excluding countersink outer geometry while preserving required cut profiles.
