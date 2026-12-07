---
title: Watermark | PDMPublisher PDM Task
description: Add a drawing watermark using the PDMPublisher PDM task Annotations editor.
ms.date: 12/07/2026
ms.topic: how-to
---

# Watermark

These instructions apply to the **PDMPublisher PDM task** in SOLIDWORKS PDM Administration.

## Open the Annotations editor

Open the task's properties and select **Publish**. Scroll to **Additional settings**, then click **Annotations…**.

![PDM task Publish settings showing the Annotations button under Additional settings](/images/pdmpublisher/screenshots/task-watermark-open-annotations.png)

## Configure the watermark

1. Click **A** on the toolbar to add a note, then enter the watermark text. Double-click an existing note to edit it.
2. Select the note and enable **Include in export** and **Watermark** in the sidebar.
3. Set the position, font, text size, and color. With **Percent** position units, **X = 50** and **Y = 50** place the watermark's center at the sheet center.
4. Choose the sheets to receive the watermark. The example below uses **All sheets**.
5. Click **OK** to accept the annotation changes, then **OK** in the task properties to save the task settings.

![PDM task Annotations editor showing a gray diagonal watermark with Include in export and Watermark enabled, centered at X 50 and Y 50 percent on all sheets](/images/pdmpublisher/screenshots/task-watermark-editor.png)

The example uses **Arial**, size **72**, and the light gray color **#DCDCDC**. The preview rotates the watermark 45 degrees; exported text is placed behind the drawing. X and Y locate the watermark's center.

Watermarks start gray. Use the toolbar swatch or a `#RRGGBB` value to change the color. Clearing **Watermark** removes the rotation and preserves the font and color.

**QR code** and **Watermark** are alternative renderings of the same note.
