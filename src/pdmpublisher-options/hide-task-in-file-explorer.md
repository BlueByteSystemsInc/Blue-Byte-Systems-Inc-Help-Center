---
title: Hide Task in File Explorer | PDMPublisher Options
description: Hide the PDMPublisher command from the PDM File Explorer right-click menu.
ms.date: 12/17/2026
ms.topic: reference
---

# Hide Task in File Explorer

![Hide task in file explorer setting](/images/pdmpublisher/screenshots/options-018-property-hide-task-in-file-explorer.png)

By default, the task appears under **Tasks** when you right click a file in the vault.

## Hide or restore a task

1. In SOLIDWORKS PDM Administration, open the vault and expand **Tasks**.
2. Open the task properties and select **Publish**.
3. Under **File Explorer Right-click Menu**, select **Hide Task in File Explorer** to remove the command or clear it to restore the command.
4. Click **OK** to save, then right click a vault file and check the **Tasks** menu.

## If the task is still visible

[Update PDMPublisher in the vault](../pdmpublisher-task-updater.md) using PDMDeploy or the [latest CEX](https://docs.bluebyte.biz/downloads/PDMPublisher.cex?release=20261154). Confirm the installed build in PDM Administration. Reopen the task, select Hide Task in File Explorer and click OK, even if the box was already checked.
