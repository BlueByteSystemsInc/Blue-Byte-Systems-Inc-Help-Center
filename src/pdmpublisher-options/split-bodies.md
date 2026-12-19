---
title: Split Bodies | PDMPublisher Options
description: Export multi-body parts into separate body files.
ms.date: 12/15/2026
ms.topic: reference
---

# Split Bodies

![Split Bodies setting in PDMPublisher for SOLIDWORKS](/images/pdmpublisher/solidworks/ui-preview/Settings/Settings_Publish_Checkbox8_Split_bodies_Light_100.png)

Exports bodies from a multi-body part into separate files. The body name is appended to the generated filename.

> [!NOTE]
> This setting is available in both the **PDM task** and **SOLIDWORKS add-in**.

## Choose how bodies are grouped

When **Split Bodies** is enabled, select **Cut-list item grouping...** on the Publish page.

![Cut-list item grouping choices for Split Bodies](/images/pdmpublisher/screenshots/task-split-body-grouping-20260933.png)

- **Every body** exports a separate file for every body and appends the body name to the filename.
- **One per cut-list item** exports one representative body for bodies with matching geometry and material in the same cut-list item. The filename includes the quantity per part. A body that cannot be verified against its group is exported separately.

The grouping choice is stored with the task and is included when task settings are imported, exported, or shared by PIN. Existing tasks continue to use **Every body** until the setting is changed.

> [!IMPORTANT]
> For sheet metal in a PDM task, open [Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md#multiple-bodies) and choose Separate file for each body. In PDMPublisher for SOLIDWORKS, open Flat Pattern Settings and choose a separate DXF for each body. Neither option requires Split bodies.

## Inventor solid bodies

In the PDM task, **Split bodies** can export each solid body of an Inventor part separately; these copies contain geometry without the original feature history or sheet metal definition, and cut list grouping does not apply.

See [Publish Inventor Files](../pdmpublisher-inventor.md).
