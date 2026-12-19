---
title: Black-and-white PDF | PDMPublisher PDM Task
description: Export drawing PDFs without colored lines using native PDF export or Microsoft Print to PDF.
ms.date: 11/18/2026
ms.topic: reference
---

# Black-and-white PDF

In Publish, open PDF output and select the monochrome PDF option to remove color from drawing lines. This option is off by default for new and existing tasks.

![Publish tab showing the unchecked Black-and-white PDF option beside the PDF method setting](/images/pdmpublisher/screenshots/task-black-and-white-pdf.png)

Select PDF as an export format, then enable this option when a monochrome drawing is required. It applies to both PDF methods:

- **Native PDF export:** temporarily disables SOLIDWORKS's PDF color preference for the export.
- **Microsoft Print To PDF:** temporarily sets the drawing's page setup to black-and-white for printing.

The task restores the prior color setting after the operation, including when export raises an error. Leaving the option off preserves the existing color behavior. This option applies to drawing PDF output; it does not change other export formats or recolor existing PDFs.

See [Microsoft Print To PDF](use-microsoft-print-to-pdf.md) for choosing the PDF method. Test a representative drawing with your task host and chosen method before using the setting in production.
