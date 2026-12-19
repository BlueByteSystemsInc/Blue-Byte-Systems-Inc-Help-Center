---
title: Update the PDMPublisher PDM Task
description: Start an update from the PDMPublisher menu in PDM Administration and verify the installed build in your vault.
ms.topic: how-to
ms.date: 12/19/2026
---

# Update the PDMPublisher PDM Task

You can update PDMPublisher directly from PDM Administration without waiting for a notification. The updater keeps your existing task settings. You need permission to edit add-ins in the selected vault.

## Install an update

1. Save open PDM edits, finish running tasks on this computer and close SOLIDWORKS.
2. Open SOLIDWORKS PDM Administration and expand the vault you want to update.
3. Expand Add-ins, right click PDMPublisher and choose Update PDMPublisher… to open the updater.

![PDMPublisher menu under Add-ins showing Update PDMPublisher and Update Settings](../images/pdmpublisher/screenshots/task-update-menu.png)

Update Settings… controls [who receives notifications](#choose-who-receives-notifications). Use Update PDMPublisher… directly above it to install an update.

Check the vault name, running build and available build. Open [Release notes](pdmpublisher-task-release-notes.md) to review the changes. The information icon explains which programs will close.

![Updater showing the vault, available build and Update and restart PDM button](../images/pdmpublisher/screenshots/task-update-install.png)

> [!IMPORTANT]
> Installation stops local PDM clients and tasks, closes File Explorer and clears the PDMPublisher cache for this vault. Other computers are not restarted.

Click Update and restart PDM. Sign in when prompted. If a red message asks you to close SOLIDWORKS, save your work, close SOLIDWORKS and click Update and restart PDM again.

## Verify the update

Wait for the updater to confirm that the new build is installed and verified. In this example, the log shows an update from build 20261154 to 20261155. The last entry confirms that the installed files match the downloaded package.

![Build 20261155 installed and verified with a red completion message below the log](../images/pdmpublisher/screenshots/task-update-complete.png)

The red message “Installation complete. You can close this dialog.” confirms success. Close the updater, check the build beside PDMPublisher under Add-ins in the same vault and run a test publish.

If Update PDMPublisher… is missing, use [PDMDeploy](updateaddinswithcdpdm.md) or [import the latest CEX](installingpdmaddins.md). If verification fails, [create a support ticket](https://support.bluebyte.biz/) with the build number and error message.

## When an update is available

When you launch a publishing task, a notice may appear in the bottom right corner of your screen. Publishing continues while you decide. Scheduled tasks skip this check.

![Example update notice showing the installed build, Update now, Ignore and the option to stop reminders](../images/pdmpublisher/screenshots/task-update-notification.png)

* Update now opens the updater. You choose when to start installation.
* View update appears if you need an administrator to install the update.
* Ignore closes the notice for this vault until your next Windows sign in. The notice closes automatically after 20 seconds.
* Do not show me this message again turns off future notices for your PDM account in this vault, even if you belong to a selected group. To keep publishing without updating, select the box and click Ignore.

Use Release notes to review the changes or Documentation to open the help center. The build numbers in the illustrations are examples.

## Choose who receives notifications

In PDM Administration, expand the vault and Add-ins, right click PDMPublisher and choose Update Settings. You need permission to edit add-ins.

![Update Settings with separate search boxes for users and groups](../images/pdmpublisher/screenshots/task-update-settings.png)

1. Select Check for updates when a publishing task starts to enable notices for the vault. Clear it to pause notices without losing your selections.
2. Search for users or groups and check the names you want to notify. Searching keeps your other selections.
3. Click OK to save.

By default, notifications are on for Admin and the PDM user who first launches an interactive task. If you save Update Settings before that launch, your saved selections apply instead.

To restore reminders, find the user marked (opted out), check their name and click OK. Selecting a group alone will not restore that user's reminders.
