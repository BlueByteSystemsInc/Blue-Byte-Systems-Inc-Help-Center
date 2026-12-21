---
title: Mise à plat | Paramètres de tôlerie
description: Exportez le contour déplié, les lignes de pliage et les détails de fabrication.
ms.topic: how-to
---

# Mise à plat

[Paramètres de tôlerie](export-sheet-metal-flat-pattern-dxf.md) → Mise à plat

![Géométrie et lignes de pliage sélectionnées](/images/pdmpublisher/screenshots/task-metal-flat.png)

Choisissez Flat pattern pour déplier la pièce. Dans cet exemple, Flat pattern geometry inclut le contour et les découpes, et Bend lines indique les plis. Décochez Bend lines pour ne garder que les trajets de coupe.

Hidden edges ajoute les arêtes cachées et Sketches les esquisses. Merge coplanar faces supprime les limites entre faces adjacentes dans un même plan. Library features et Forming tools incluent les éléments de bibliothèque et de formage. Bounding box encadre la pièce pour estimer la matière nécessaire.

Pour les trous fraisés compatibles de l’Assistant pour le perçage, la première case sous la ligne conserve uniquement le petit diamètre. La seconde ajoute `-FlatPattern` au nom du fichier pour éviter un conflit avec une mise en plan.

Single file regroupe les corps. Separate file for each body crée un fichier par corps. Utilisez cette option pour Face ou Loops si la pièce comporte plusieurs mises à plat.

OK conserve vos choix, Cancel les annule et Reset defaults rétablit les valeurs initiales. Enregistrez ensuite la tâche.
