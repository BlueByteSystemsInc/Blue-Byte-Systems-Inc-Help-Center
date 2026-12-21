---
title: Paramètres avancés | Paramètres de tôlerie
description: Réglez la version, l’orientation, les polices, les lignes et les courbes.
ms.topic: how-to
---

# Paramètres avancés

[Paramètres de tôlerie](export-sheet-metal-flat-pattern-dxf.md) → Paramètres avancés

![Options grisées quand le remplacement est désactivé](/images/pdmpublisher/screenshots/task-metal-advanced.png)

Ouvrez Advanced settings. Laissez Override SOLIDWORKS export preferences décoché pour utiliser les réglages du poste de traitement. Cochez cette option pour activer les champs grisés.

Choisissez une version compatible avec le logiciel destinataire parmi R2018, R2013, R2010 et R2007. Conservez l’orientation du modèle ou inversez X ou Y en DXF. Sélectionnez les polices AutoCAD STANDARD ou TrueType et les styles de ligne AutoCAD ou SOLIDWORKS.

Pour associer des entités à des calques, activez [Use a custom mapping file](sheet-metal-custom-mapping-file.md) et cliquez sur Browse. Le poste de traitement doit pouvoir lire le fichier.

Merge nearby endpoints joint les extrémités selon une tolérance positive en millimètres. Splines conserve les courbes et Polylines les convertit en segments.

OK conserve vos choix, Cancel les annule et Reset defaults rétablit les valeurs initiales. Enregistrez ensuite la tâche.
