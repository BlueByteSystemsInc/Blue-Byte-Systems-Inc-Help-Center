---
title: Face | Sheet Metal Settings
description: Export one planar face with its cutouts.
ms.topic: how-to
---

# Face

[Sheet Metal Settings](export-sheet-metal-flat-pattern-dxf.md) → Face

Choose Face to export a planar face and its cutouts. The task unfolds the part for selection and restores its previous state afterward.

![Named face selected with the Face name field ready for input](/images/pdmpublisher/screenshots/task-metal-face.png)

Under Select face by, choose one rule.

1. Flat pattern fixed face uses the face that stays in place when SOLIDWORKS unfolds the part.
2. Largest planar face selects the largest flat surface. If two faces tie, use the fixed face or a named face.
3. Named face uses a name assigned in SOLIDWORKS. Fill the empty Face name field shown above with a name such as `LASER_FACE`.

If the rule cannot identify exactly one planar face, the task skips that export and reports the file and configuration.

Click OK and save the task to keep changes. Cancel discards changes to the dialog. Reset defaults restores the initial selections.
