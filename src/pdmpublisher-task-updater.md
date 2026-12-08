---
title: Update the PDMPublisher PDM Task
description: Update the PDM task using PDMDeploy or a CEX file.
ms.topic: how-to
---

# Update the PDMPublisher PDM Task

Update the add-in in your vault using [PDMDeploy](updateaddinswithcdpdm.md) or import the supplied [CEX file](installingpdmaddins.md) in PDM Administration.

1. Finish running publishing tasks and save any task setup changes.
2. Sign in to the vault with an account permitted to update add-ins.
3. Install the package using PDMDeploy, or import the CEX file and confirm replacement of the existing PDMPublisher add-in.
4. Follow any PDM restart prompts, then check the version under the vault's Add-ins node.
5. Review your existing task settings before running a test publish.

For installation errors, record the full PDM error message and contact [support](https://support.bluebyte.biz).

## When task settings cannot open

Starting with build **20261134**, a missing or conflicting component can show **Could not open task settings**. Choose:

- **Restart PDM:** save your work first. Closes local PDM Administration, File Explorer and PDM client processes, clears this vault's PDMPublisher cache, and reopens PDM. Close SOLIDWORKS and the local task host before using this option. Other vaults' caches are not cleared. Sign in if prompted, then reopen the task settings.
- **Ignore:** closes the message without opening the task settings or restarting PDM.
- **Send email:** opens a support email draft with the error details and stack trace attached as a text file. Review it in your email app and send it. If no compatible email app opens, the report is saved for you to attach manually.

Restarting may resolve a local version conflict. If the problem continues, use **Send email** to contact support.
