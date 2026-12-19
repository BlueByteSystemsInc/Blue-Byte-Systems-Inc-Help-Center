---
title: Sheets to Export | PDMPublisher Options
description: Choose which sheets to publish from SOLIDWORKS and Inventor drawings.
ms.date: 12/18/2026
ms.topic: reference
---

# Sheets to Export

In Publish, go to Drawing Sheets and choose Sheets to export.

| Option | What gets exported |
| --- | --- |
| **All sheets** | Every sheet, regardless of the pattern. |
| **Sheets matching name** | Sheets whose names match the pattern, subject to the rules below. |
| **Exclude sheets matching name** | Every sheet except those whose names match one of your patterns. |

![Drawing Sheets in the PDM task with the exclusion option selected and the circular help button beside the heading](../../images/pdmpublisher/screenshots/task-sheet-exclusion.png)

## Exclude sheets matching name

To leave out a cover page and all notes sheets, enter `Cover;Notes*` in **Sheet name pattern**. If nothing matches, all sheets are exported. If every sheet matches, the export stops with an error. This also applies to a drawing with only one sheet.

Click the **?** beside **Drawing Sheets** for [more pattern examples](sheet-name-pattern.md#exclude-sheets-matching-name).

## Sheets matching name

For SOLIDWORKS drawing PDFs, a drawing with one sheet always exports that sheet. For drawings with multiple sheets, PDMPublisher exports the matching sheets in their original order.

> [!IMPORTANT]
> If no sheet matches in a SOLIDWORKS drawing, PDMPublisher exports all sheets and records the fallback in the log. To leave out specific sheets, choose **Exclude sheets matching name**.

## Inventor drawings in the PDM task

For IDW and Inventor DWG drawings, **Sheets matching name** stops the export if no sheet matches. **Exclude sheets matching name** stops the export only if the pattern excludes every sheet. Image exports create one file per selected sheet and include sheet names when several sheets are selected.

See [Inventor drawings and annotations](../pdmpublisher-inventor.md#drawings-and-annotations).