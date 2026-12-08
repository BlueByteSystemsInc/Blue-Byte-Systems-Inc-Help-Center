---
title: Use Microsoft Print To PDF to Save PDFs | PDMPublisher Options
description: Use Microsoft Print to PDF for PDF creation.
ms.date: 12/01/2026
ms.topic: reference
---

# Use Microsoft Print To PDF to Save PDFs

![Use Microsoft Print To PDF setting](/images/pdmpublisher/screenshots/options-032-property-use-microsoft-print-to-pdf-to-save-pdfs.png)

Uses the Windows **Microsoft Print to PDF** printer path when creating PDFs.

Use this only when the normal PDF export path does not match your environment or output requirements.

Starting with **PDM task build 20261136**, native PDF and 3D PDF exports do not automatically open the saved PDF in a viewer. This helps keep generated files available for publishing into PDM.

For monochrome drawing output, enable [Black-and-white PDF](black-and-white-pdf.md) under **Publish → PDF output** (task build 20261129 and later). This option also works with native PDF export.

## Drawing preparation before PDF output

In **PDM task build 20261131 and later**, preparation runs automatically for both native PDF export and Microsoft Print to PDF. There is no additional checkbox.

1. Activate each sheet selected by [Sheets to Export](sheets-to-export.md).
2. Resolve lightweight drawing views and load referenced models that are not already loaded.
3. Verify that each model reference is loaded, then force a rebuild and redraw of the sheet.
4. Restore the original active sheet before creating the PDF.

The activity log reports reference resolution and completion. If a reference cannot load or a rebuild fails, the task logs a warning with the affected sheet and reference details, then continues preparing the remaining views and sheets and creating the PDF. Preparation warnings do not fail the task. Review the PDF because unresolved references or rebuild problems can leave stale drawing content. Actual PDF export or printing errors still report failure.

This preparation does not change which vault versions are selected by **Work with latest version** or **Get latest revision only**, and does not save the rebuilt source drawing. Rebuilding cannot repair an invalid property link or supply a missing property value. The change applies to the PDM task, not the SOLIDWORKS add-in.
