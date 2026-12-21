---
title: Custom mapping file | Sheet Metal Settings
description: Map entities to layers using a fixed path or a vault placeholder.
ms.topic: how-to
---

# Custom mapping file

[Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md) → [Advanced settings](sheet-metal-advanced-settings.md) → Custom mapping file

Select Override SOLIDWORKS export preferences and Use a custom mapping file. Choose Browse for a fixed path or use the arrow in the path field to insert the same placeholders as Export Location and Filename.

![Vault root folder followed by the path to Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Select Vault root folder and type `\Standards\Laser.map` after the placeholder. The task saves the following template.

`(VaultRootFolder)\Standards\Laser.map`

The task resolves the path for each configuration on the task computer. If the local vault root is `C:\Projects`, the example opens `C:\Projects\Standards\Laser.map`. If the file is missing, check the reported path and make sure the task account can read the local file.

Click OK and save the task to keep changes. Cancel discards changes to the dialog. Reset defaults restores the initial selections.
