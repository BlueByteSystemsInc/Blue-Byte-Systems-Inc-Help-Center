---
title: Check a task with Assistant
description: Review the current Publish settings and file permissions before running a task.
ms.date: 12/20/2026
ms.topic: how-to
---

# Check a task with Assistant

Assistant checks the settings currently open on Publish, including changes you have not saved. It does not run the task, check out files or create a test log.

## Run checks

1. In SOLIDWORKS PDM Administration, sign in to your vault, expand Tasks and open the PDMPublisher task.
2. On Publish, choose your output formats, folders and filename. Open Assistant next to Publish.
3. Check User launching the task. It defaults to your current PDM login. Users who can modify tasks can select another vault user for testing. The field is hidden when the task command is hidden in File Explorer.
4. Check PDM execution account. This comes from Execute task as user on the Add-in page. Select the information icon for help. Choosing a different launch user does not change the execution account.
5. Choose Browse to select representative vault files, then select Run checks. You can leave the file list empty to review settings alone.

![Example results with a PDF fix and a DXF warning](../images/pdmpublisher/screenshots/task-assistant.png)

[View the same results in dark mode](../images/pdmpublisher/screenshots/task-assistant.dark.png)

## Read the results

Select any row to expand its explanation. Failed checks open automatically.

* Green check mark · Passed means the named check succeeded.
* Red cross · Failed identifies a problem to correct before publishing.
* Amber exclamation mark · Warning means the setting may be intentional. Review the explanation.
* Gray information icon · Not checked means the Assistant needs more information or you must verify access in PDM or Windows.

## What each check covers

| Check | What to review |
| --- | --- |
| Input extensions | The [input filter](options.md#task-input-file-types) must allow each selected file. An empty filter accepts every extension. |
| Output extensions | Choose recognized [file formats](pdmpublisher-options/file-formats.md). Confirm the task computer has the application needed for each conversion. |
| Export locations and second location | Check the folder, filename, second destination and any active [extension rules](pdmpublisher-options/export-location.md). Each active format needs a unique rule and a folder. |
| Annotations | Enabled notes need content and a positive font size or QR code width. Enter sheet names if you select These sheets. |
| Conditions | Enabled rules, including those inside groups, need a comparison and a value. Variable rules also need a variable name. Test a file separately to see whether it meets the conditions. |
| Launch permission and task launch | On Permissions, check the user or their group. If the command is hidden, review the workflow transition or schedule that starts the task. |
| Execution account | A pass confirms that the configured account exists in the vault. Check its access to files and folders separately. |
| Source file and source access | Select a file in this vault. For your own account, Assistant checks read access. For another account, it looks for folder and workflow state grants. Confirm effective access as that user. |
| Assembly BOM and references | When the selected SOLIDWORKS assembly needs references for individual exports or a merged PDF, check the execution account’s access to the [BOM layout](pdmpublisher-options/template.md). Verify component versions and workflow states separately. |
| Log folder and launcher log access | With File Activity Logs on, check who can add files to the [log folder](pdmpublisher-options/log-folder-vault-only.md). The execution account writes the log. A separate result for the launcher is informational. For a folder outside the vault, verify Windows write access on the task computer. |
| Output access | Verify that the execution account can add files and check out existing files in every resolved destination. |

## Use Fix

* Table of contents requires Adobe PDF and Merge PDFs. Select Fix to enable both. If you do not need a table of contents, turn it off on Publish.
* DXF or DWG drawing output alone does not unfold a part. Select Fix to enable [sheet metal export](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md) with Flat pattern. If you only need drawings, faces, loops or model views, keep your chosen method.

Review the proposed change before confirming. Assistant runs the checks again. Review Publish and save the task to keep your changes. Fix does not change permissions.

Use Copy report to include results and explanations in a [support ticket](https://support.bluebyte.biz/). Review file paths and account names before sharing.
