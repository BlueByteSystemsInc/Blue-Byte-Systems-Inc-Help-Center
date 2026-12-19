---
title: Sheet Name Pattern | PDMPublisher Options
description: Include or exclude drawing sheets using names, wildcards and configuration placeholders.
ms.date: 12/18/2026
ms.topic: reference
---

# Sheet Name Pattern

Open **Publish** and scroll to **Drawing Sheets**. Choose a mode under **Sheets to export**, then enter a name or pattern under **Sheet name pattern**. The **?** beside the heading opens this guide.

## Exclude sheets matching name

Choose Exclude sheets matching name and enter the names to omit. Separate multiple patterns with semicolons. Matching ignores capitalization.

![The PDM task set to exclude Cover, Notes and Internal sheets](../../images/pdmpublisher/screenshots/task-sheet-exclusion.png)

| Pattern | Sheets left out |
| --- | --- |
| `Cover` | The sheet named Cover |
| `Notes*` | Notes, Notes 1 and Notes Final |
| `REV?` | REV1 and REVA, but not REV10 |
| `Cover;Notes*;Internal*` | Cover and all sheets starting with Notes or Internal |

For example, a drawing with **Cover**, **Sheet1**, **Notes A**, and **Sheet2** exports **Sheet1** and **Sheet2** in that order when you enter `Cover;Notes*`.

If nothing matches, all sheets are exported. If every sheet matches, PDMPublisher stops that drawing export and asks you to change the pattern. This also applies to drawings with a single sheet. Replace the default `*` before exporting.

## Sheets matching name

For Inventor drawings, a pattern that matches no sheets stops the export.

For SOLIDWORKS drawing PDFs, the following rules apply.

- For a one-sheet drawing, PDMPublisher ignores the pattern and exports the only sheet.
- For a drawing with two or more sheets, PDMPublisher exports the matching sheets.
- If the evaluated pattern matches no sheets, PDMPublisher falls back to exporting all sheets.

> [!WARNING]
> Check the SOLIDWORKS export log if you expected fewer sheets. A spelling error or a missing property can cause the pattern to match nothing.

## Wildcards

Use `*` to match any text and `?` to match one character.

Examples:

- `*` matches every sheet.
- `Sheet*` matches `Sheet1`, `Sheet2`, and `Sheet-Main`.
- `REV?` matches `REV1` or `REVA`.
- `DXF*` matches sheets whose names start with `DXF`.

## Match the Configuration Name

The examples below use **Sheets matching name** for a SOLIDWORKS drawing. With **Exclude sheets matching name**, matching sheets are left out.

Use `(ConfigurationName)` when a drawing sheet is named after the configuration being exported. PDMPublisher evaluates the placeholder before matching the sheet name.

For example, if the selected configuration is `Machined`:

| Sheet name pattern | Evaluated pattern | Matches | Does not match |
| --- | --- | --- | --- |
| `(ConfigurationName)` | `Machined` | `Machined` | `Default`, `Machined-DXF` |
| `(ConfigurationName)*` | `Machined*` | `Machined`, `Machined-DXF` | `Default` |
| `*(ConfigurationName)*` | `*Machined*` | `Machined`, `DXF-Machined`, `Machined-REV-A` | `Default` |

As another example, suppose a drawing contains sheets named `Default`, `Machined`, and `Welded`. When the selected configuration is `Welded` and the pattern is `(ConfigurationName)`, only the `Welded` sheet is exported.

If the selected configuration is `Painted` and none of those sheets is named `Painted`, all three sheets are exported because the evaluated pattern has no matches.

[See all sheet selection options](sheets-to-export.md).
