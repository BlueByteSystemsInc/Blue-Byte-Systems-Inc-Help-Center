---
title: Review Files Before Publishing on Task Launch | PDMPublisher Options
description: Review files and output formats before starting a PDM publishing task.
ms.date: 12/15/2026
ms.topic: reference
---

# Review Files Before Publishing on Task Launch

Enable **Review files before publishing on task launch** under **File Explorer Right-click Menu** on the task's **Publish** page. When you launch the task from File Explorer, the review window lets you choose files and output formats before publishing starts.

## Review the files

* Select **Add files…** to choose more files from the vault.
* Select **From CSV…** to add files from a CSV list.
* Use the search box to find a file, folder or configuration.
* Check the files to publish, or clear their checkboxes to exclude them.
* Use **Select all** or **Exclude all** for the rows currently shown.

The list shows **File**, **Configuration**, **Folder** and **Referenced by**. Where configuration choices are available, select the configuration for that row; rows marked **View only** do not offer a configuration choice.

## Choose output formats

Use **Output formats for this run** to select the formats to create. These choices apply to this run and do not change the saved task formats. See [File Formats](file-formats.md) for source document support.

The export location is shown for reference. Change output folders and other publishing rules in PDM Administration before launching the task.

## Start or cancel

Select **Publish** to continue with the checked files and selected formats. Select **Cancel** to close the window without running the task.

Leave this option disabled for tasks that should run without an interactive review.

## If the review window fails to open

If you see “The calling thread cannot access this object because a different thread owns it”, [update the task with PDMDeploy](../pdmpublisher-task-updater.md). Follow any prompts to restart PDM, then try again with the review option enabled.
