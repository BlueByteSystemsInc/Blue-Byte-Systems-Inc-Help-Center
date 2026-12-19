---
title: Paramètres d’exportation de tôlerie | PDMPublisher
description: Exporter les pièces de tôlerie en DXF ou DWG
ms.date: 12/19/2026
ms.topic: reference
---

# Paramètres d’exportation de tôlerie

Dans Administration PDM, ouvrez la tâche et sélectionnez Publish. Dans Specialized exports, activez Export sheet metal parts to DXF or DWG et ouvrez Sheet Metal Settings. Choisissez DXF ou DWG dans le coin supérieur droit.

Choisissez DXF pour exporter uniquement les contours extérieurs ou intérieurs ou pour inverser un axe. Le format DWG conserve tous les contours sans inversion. Si SOLIDWORKS signale un échec en DWG, essayez le format DXF.

## Mise à plat

![Géométrie et lignes de pliage sélectionnées](/images/pdmpublisher/screenshots/task-metal-flat.png)

Choisissez Flat pattern pour déplier la pièce. Dans cet exemple, Flat pattern geometry inclut le contour et les découpes, et Bend lines indique les plis. Décochez Bend lines pour ne garder que les trajets de coupe.

Hidden edges ajoute les arêtes cachées et Sketches les esquisses. Merge coplanar faces supprime les limites entre faces adjacentes dans un même plan. Library features et Forming tools incluent les éléments de bibliothèque et de formage. Bounding box encadre la pièce pour estimer la matière nécessaire.

Pour les trous fraisés compatibles de l’Assistant pour le perçage, la première case sous la ligne conserve uniquement le petit diamètre. La seconde ajoute `-FlatPattern` au nom du fichier pour éviter un conflit avec une mise en plan.

Single file regroupe les corps. Separate file for each body crée un fichier par corps. Utilisez cette option pour Face ou Loops si la pièce comporte plusieurs mises à plat.

## Face

![Face nommée et champ de saisie vide](/images/pdmpublisher/screenshots/task-metal-face.png)

Face exporte une face plane avec ses découpes. Flat pattern fixed face utilise la face fixe du dépliage. Largest planar face exige une seule face de superficie maximale. En cas d’égalité, choisissez la face fixe ou Named face.

Dans l’exemple, remplissez Face name avec le nom attribué dans SOLIDWORKS, par exemple `LASER_FACE`. Si la règle ne désigne pas une face unique, la tâche ignore cet export et indique le fichier et la configuration.

## Contours

![Face fixe avec deux trous et une rainure](/images/pdmpublisher/screenshots/task-metal-loops.png)

Choisissez Loops et appliquez la même règle de sélection de face. Dans cet exemple, Outer loop only conserve le périmètre seul et Inner loops only les deux trous et la rainure. Ces deux options exigent DXF. All loops exporte le périmètre et les trois découpes en DXF ou DWG.

## Vues du modèle

![Vues standard et personnalisées sans sélection](/images/pdmpublisher/screenshots/task-metal-views.png)

Dans Model views, sélectionnez au moins une vue de la configuration active. Pour une vue enregistrée, entrez son nom dans Custom view name et cliquez sur Add view. Cette vue doit exister dans chaque pièce.

Also export a flat pattern for each body ajoute les mises à plat. Single file regroupe les vues. Separate file for each view crée un fichier portant le nom de chaque vue.

## Paramètres avancés

![Options grisées quand le remplacement est désactivé](/images/pdmpublisher/screenshots/task-metal-advanced.png)

Ouvrez Advanced settings. Laissez Override SOLIDWORKS export preferences décoché pour utiliser les réglages du poste de traitement. Cochez cette option pour activer les champs grisés.

Choisissez une version compatible avec le logiciel destinataire parmi R2018, R2013, R2010 et R2007. Conservez l’orientation du modèle ou inversez X ou Y en DXF. Sélectionnez les polices AutoCAD STANDARD ou TrueType et les styles de ligne AutoCAD ou SOLIDWORKS.

Pour associer des entités à des calques, activez Use a custom mapping file et cliquez sur Browse. Le poste de traitement doit pouvoir lire le fichier.

Merge nearby endpoints joint les extrémités selon une tolérance positive en millimètres. Splines conserve les courbes et Polylines les convertit en segments.

### Fichier de mappage personnalisé

Cochez Override SOLIDWORKS export preferences et Use a custom mapping file. Cliquez sur Browse pour choisir un chemin fixe ou sur la flèche du champ pour insérer les mêmes paramètres que dans Export Location et Filename.

![Dossier racine du coffre suivi du chemin vers Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Sélectionnez Vault root folder et ajoutez `\Standards\Laser.map` après le paramètre. La tâche enregistre le modèle suivant.

`(VaultRootFolder)\Standards\Laser.map`

La tâche détermine le chemin pour chaque configuration sur le poste de traitement. Si la racine locale du coffre est `C:\Projects`, le fichier est `C:\Projects\Standards\Laser.map`. En cas d’erreur, vérifiez le chemin indiqué et les droits de lecture du compte de la tâche.

OK conserve vos choix, Cancel les annule et Reset defaults rétablit les valeurs initiales. Enregistrez ensuite la tâche.

Dans PDMPublisher pour SOLIDWORKS, utilisez Flat Pattern Settings pour exporter la mise à plat au format DXF.
