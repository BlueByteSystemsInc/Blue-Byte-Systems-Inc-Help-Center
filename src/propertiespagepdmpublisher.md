---
title: Creating a New Task | PDMPublisher | SOLIDWORKS PDM
description: Create your first PDMPublisher task in SOLIDWORKS PDM Administration.
ms.date: 12/15/2026
ms.topic: conceptual
---

# Set Up Your First PDMPublisher Task

<p class="bbs-read-time">Read time: 2 minutes</p>

> [!NOTE]
> Before creating a task, make sure:
> - **PDMPublisher** has been added to your vault.
> - You have activated your license. See [Licensing](licensespdmpublisher.md).
>
> After validating the license and before saving your first task, review these important settings:
> - For Inventor files, install Inventor on the task host and follow [Publish Inventor Files](pdmpublisher-inventor.md).
> - For SOLIDWORKS assembly processing, select the correct [Template](pdmpublisher-options/template.md). This is critical when PDMPublisher needs to calculate assembly references, configurations, or quantities.
> - Confirm [Use this version of SOLIDWORKS](pdmpublisher-options/use-this-version-of-solidworks.md) points to a SOLIDWORKS version installed on the task host computer.
> - Set a valid [Export Location](pdmpublisher-options/export-location.md) and [Filename](pdmpublisher-options/filename.md). Avoid trailing backslashes in export paths, and use filename placeholders such as revision, configuration, or sheet name when one source file can create multiple outputs.
> - If you need troubleshooting records, enable [Vault Activity Logs](pdmpublisher-options/turn-on-activity-tracking.md) and set [Log Folder (Vault Only)](pdmpublisher-options/log-folder-vault-only.md) to `(VaultRootFolder)\Logs\PDMPublisher`. Create this folder manually and make sure the user running the task, or the task host account, can add log files there.

## Create the Task

1. Open the SOLIDWORKS PDM Administration tool.

2. Right-click **Tasks**, then select **New Task...**.

   <p align="center">
     <img src="../images/pdmpublishernewtask.png" alt="Create a new PDM task" width="300">
   </p>

3. Enter a unique name for the task. Use a name that clearly describes what the task exports, then review the notes above before saving.

4. On the **Add-in** page, choose **PDMPublisher** from the **Add-in** dropdown.

   <p align="center">
     <img src="../images/pdmpublisher/screenshots/task-setup-addin-20261012.png" alt="PDMPublisher selected on the Add-in page" width="800">
   </p>

5. Click **Next**.

6. On the **Execution Method** page, choose which computers are allowed to run the task.

   This page comes after the add-in selection. Only computers checked in this list are considered as task execution machines.

   <p align="center">
     <img src="../images/pdmpublisher/screenshots/task-setup-execution-method-20261012.png" alt="PDMPublisher task execution method" width="800">
   </p>

   If the computer list is empty, right-click the SOLIDWORKS PDM icon in the Windows tray and open **Task Host Configuration**.

   <p align="center">
     <img src="../images/pdmicontry.png" alt="SOLIDWORKS PDM tray icon" width="300">
   </p>

7. In **Task Host Configuration**, permit **PDMPublisher** on the task host computer.

   <p align="center">
     <img src="../images/taskhostconfiguration.png" alt="Permit PDMPublisher in Task Host Configuration" width="800">
   </p>

8. Configure the **Scheduling** page if SOLIDWORKS PDM should launch this task automatically. See [Scheduled Items](scheduleditems.md) when the scheduled task should process a saved list of files.

   <p align="center">
     <img src="../images/pdmpublisher/screenshots/task-setup-scheduling-20261012.png" alt="SOLIDWORKS PDM task scheduling page" width="800">
   </p>

   Scheduling is SOLIDWORKS PDM's own scheduling framework. It controls when the task starts.

9. On **Publish**, configure the output and file-processing rules. At the bottom, choose [task input file types](options.md#task-input-file-types), or leave the extension selection empty to allow all file types. For controlled releases, review [Use latest released versions only](options.md#use-latest-released-versions-only). Review the PDMPublisher setup pages listed below.

10. Check the task with [Assistant](pdmpublisher-assistant.md) before saving.

11. On **Integrations**, optionally configure an ERP connector that runs after a successful publish.

12. On **Permissions**, select the users and groups that can start the task.

13. Configure **Success Notification** and **Error Notification** only when the vault's mail system is configured and task notifications are required.

14. Click **OK** to save the task.

The task appears in File Explorer under **Tasks** in the right-click menu.

If the **Tasks** menu does not appear, see [Why is the Tasks menu missing?](pdmpublisher-task-menu-missing.md).

<p align="center">
  <img src="../images/pdmpublishertaskrmb.png" alt="PDMPublisher task in the File Explorer right-click menu" width="800">
</p>

To reuse an existing task's PDMPublisher settings, see [Share task settings using a PIN](options.md#share-task-settings-using-a-pin).

## Setup Pages

Use these pages to configure what PDMPublisher exports and how it handles each file.

| Tab | Use this page to |
| --- | --- |
| [Options](options.md) | Configure file formats, output paths, filenames, SOLIDWORKS version, templates, logs, and other export behavior. |
| [Annotations](annotations.md) | Add notes or watermarks that can include fixed text, PDM variables, and SOLIDWORKS properties. |
| [Conditions](conditions.md) | Decide which referenced files should be included when processing assemblies. |
| [Scheduled Items](scheduleditems.md) | Define files that should be processed when the task runs without selected files. |
| [Assistant](pdmpublisher-assistant.md) | Review the current Publish settings and file permissions before running a task. |
| [Integrations](task-integrations.md) | Optionally push published item data and mapped PDM variables to an ERP connector after a successful publish. |

### Publish

![PDM task Publish settings with the optional second export location](/images/pdmpublisher/screenshots/task-publish-output.png)

The first part of **Publish** defines the export location, filename, output formats, and which documents and PDM file versions are processed.

![PDMPublisher Publish page showing file and configuration settings](/images/pdmpublisher/screenshots/task-setup-publish-files-configurations-20261012.png)

Review the recommended setup items in [Options Task Page](options.md), especially export location, filename, file formats, SOLIDWORKS version, template, and activity tracking.

### Annotations

![Updated PDMPublisher Annotations editor](/images/pdmpublisher/screenshots/task-annotations-20261009.png)

The annotation table is the workspace where you create and manage notes or watermarks that will be placed on exported PDFs. Each annotation can have its own text, formatting, position, sheet rule, and active state.

### Conditions

![PDMPublisher Conditions setup page](/images/pdmpublisher/screenshots/task-setup-conditions.png)

Use conditions to control which referenced files are processed when publishing assemblies.

### Scheduled Items

![PDMPublisher Scheduled Items setup page](/images/pdmpublisher/screenshots/task-setup-scheduled-items.png)

Use Scheduled Items to provide a saved file list for runs where PDM supplies no files.

### Assistant

Check the task with [Assistant](pdmpublisher-assistant.md) before saving. Select a result for an explanation or use Fix to correct PDF and flat pattern settings.

### Integrations

![PDMPublisher PDM Task Integrations setup page](/images/pdmpublisher/screenshots/task-setup-integrations-20261012.png)

Use Integrations to run an installed ERP connector only after publishing succeeds. Connections are configured separately under the Windows account that executes the task. See [Integrations Task Page](task-integrations.md).

### Permissions and Notifications

![SOLIDWORKS PDM task permissions page](/images/pdmpublisher/screenshots/task-setup-permissions-20261012.png)

Select who can launch the task. Then use the notification pages only if success or failure messages are useful for your workflow.

| Page | Screenshot |
| --- | --- |
| Success Notification | ![SOLIDWORKS PDM task success notification page](/images/pdmpublisher/screenshots/task-setup-success-notification-20261012.png) |
| Error Notification | ![SOLIDWORKS PDM task error notification page](/images/pdmpublisher/screenshots/task-setup-error-notification-20261012.png) |
