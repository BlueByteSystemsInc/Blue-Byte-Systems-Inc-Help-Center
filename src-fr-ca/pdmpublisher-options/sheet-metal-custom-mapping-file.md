---
title: Fichier de mappage personnalisé | Paramètres de tôlerie
description: Associez les entités aux calques avec un chemin fixe ou un paramètre du coffre.
ms.topic: how-to
---

# Fichier de mappage personnalisé

[Paramètres de tôlerie](export-sheet-metal-flat-pattern-dxf.md) → [Paramètres avancés](sheet-metal-advanced-settings.md) → Fichier de mappage personnalisé

Cochez Override SOLIDWORKS export preferences et Use a custom mapping file. Cliquez sur Browse pour choisir un chemin fixe ou sur la flèche du champ pour insérer les mêmes paramètres que dans Export Location et Filename.

![Dossier racine du coffre suivi du chemin vers Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Sélectionnez Vault root folder et ajoutez `\Standards\Laser.map` après le paramètre. La tâche enregistre le modèle suivant.

`(VaultRootFolder)\Standards\Laser.map`

La tâche détermine le chemin pour chaque configuration sur le poste de traitement. Si la racine locale du coffre est `C:\Projects`, le fichier est `C:\Projects\Standards\Laser.map`. En cas d’erreur, vérifiez le chemin indiqué et les droits de lecture du compte de la tâche.

OK conserve vos choix, Cancel les annule et Reset defaults rétablit les valeurs initiales. Enregistrez ensuite la tâche.
