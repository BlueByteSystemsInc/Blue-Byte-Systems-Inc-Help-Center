---
title: Présentation de la tâche PDM
description: PDMPublisher PDM Task publie automatiquement les fichiers SOLIDWORKS depuis SOLIDWORKS PDM aux formats PDF, STEP, DXF et autres. Vous pouvez ajouter des annotations, appliquer des conditions, fusionner des PDF et planifier la publication.
ms.date: 12/18/2026
ms.topic: overview
---

# PDMPublisher PDM Task

PDMPublisher PDM Task publie automatiquement les fichiers SOLIDWORKS depuis SOLIDWORKS PDM aux formats PDF, STEP, DXF et autres. Vous pouvez ajouter des annotations, appliquer des conditions, fusionner des PDF et planifier la publication.

![Paramètres de publication dans Administration PDM](/images/pdmpublisher/screenshots/task-publish-output.png)

[Voir la démonstration](pdmpublisherdemo.md) · [PDMPublisher pour SOLIDWORKS](pdmpublishersolidworks.md)

## Premiers pas

### 1. Configuration requise

Utilisez SOLIDWORKS PDM Professional 2018 SP0 ou une version ultérieure. Sur chaque poste de tâche, installez la version de SOLIDWORKS sélectionnée pour les fichiers SOLIDWORKS, Word ou Excel pour les fichiers Office correspondants et Autodesk Inventor pour les fichiers Inventor. L’exportation HTML nécessite eDrawings Professional.

Vérifiez que le compte de la tâche peut ouvrir les fichiers sources et ajouter ou modifier les fichiers du dossier de sortie. Si vous activez la journalisation, vérifiez aussi les droits sur le dossier des journaux.

### 2. Installation

Installez PDMPublisher dans le coffre avec [PDMDeploy](updateaddinswithcdpdm.md). Pour un [essai](pdmpublishertrial.md), suivez le courriel de confirmation. Après un achat, le courriel de commande contient aussi les instructions.

Pour une [installation manuelle](installingpdmaddins.md), téléchargez le fichier CEX, ouvrez ses propriétés dans Windows et sélectionnez Débloquer si cette option apparaît. Cliquez sur OK et importez le fichier dans Administration PDM.

### 3. Activer votre licence

Après avoir ajouté PDMPublisher au coffre, cliquez sur PDMPublisher avec le bouton droit dans Administration PDM et sélectionnez Manage license. Entrez la clé de votre commande ou de votre essai et cliquez sur Activate. [Gestion des licences](licensespdmpublisher.md).

### 4. Configurer votre première tâche

1. Ouvrez le coffre dans Administration PDM. Cliquez sur Tâches avec le bouton droit et choisissez Nouvelle tâche.
2. Nommez la tâche, choisissez PDMPublisher et sélectionnez les postes autorisés à l’exécuter.
3. Dans Publish, choisissez les types de fichiers sources, les formats de sortie, le dossier et le nom de fichier. Pour les assemblages, vérifiez la disposition de la nomenclature.
4. Vérifiez la tâche avec [Assistant](pdmpublisher-assistant.md) avant de l’enregistrer.
5. Enregistrez la tâche et testez un fichier. Vérifiez le résultat avant de planifier la publication.

[Autres formats](propertiespagepdmpublisher.md) · [Paramètres de publication dans Administration PDM](options.md)

## Formats pris en charge

| Format | Fichiers sources | Exigences et remarques |
| --- | --- | --- |
| PDF (`.pdf`) | Mises en plan, documents Word et classeurs Excel | Choisissez PDF pour un document standard. |
| 3D PDF (`.pdf`) | Pièces et assemblages | Choisissez 3D PDF pour un modèle interactif. |
| DXF (`.dxf`), DWG (`.dwg`) | Mises en plan et pièces de tôlerie | Pour une pièce, ouvrez les [paramètres de tôlerie](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). |
| eDrawings (`.eprt`, `.easm`, `.edrw`) | Pièces, assemblages et mises en plan | L’extension dépend du type de fichier source. |
| STEP (`.step`), IGES (`.igs`), STL (`.stl`), Parasolid (`.x_t`, `.x_b`), ACIS (`.sat`) | Modèles | Les formats disponibles dépendent du fichier source et des convertisseurs installés. |
| HTML (`.html`) | Fichiers SOLIDWORKS compatibles | Nécessite eDrawings Professional. |
| PNG (`.png`), JPEG (`.jpg`), TIFF (`.tif`), BMP (`.bmp`), XAML (`.xaml`), Illustrator (`.ai`), Photoshop (`.psd`) | Fichiers SOLIDWORKS compatibles | Consultez les [formats de fichiers](pdmpublisher-options/file-formats.md). |
| 3D XML (`.3dxml`), 3MF (`.3mf`), IFC (`.ifc`), Universal 3D (`.u3d`), VRML (`.wrl`), VDAFS (`.vda`), CATIA Graphics (`.cgr`), HCG (`.hcg`), HOOPS (`.hsf`) | Modèles | Les formats disponibles dépendent du fichier source et des convertisseurs installés. |

## Fichiers sources pris en charge

SOLIDWORKS (`.sldprt`, `.sldasm`, `.slddrw`). Pièces, assemblages et mises en plan. Configurez le traitement des références.

Microsoft Office (`.doc`, `.docx`, `.xls`, `.xlsx`, `.xlsm`). Documents Word et classeurs Excel à convertir en PDF.

Autodesk Inventor (`.ipt`, `.iam`, `.idw`, `.dwg`). Pièces, assemblages et mises en plan. Activez Inventor sur chaque poste et sélectionnez les types de fichiers sources.

## Mise à jour de la tâche

Dans Administration PDM, cliquez sur PDMPublisher avec le bouton droit et choisissez Update PDMPublisher. Suivez les instructions et vérifiez la version installée dans le coffre.

[Mettre à jour la tâche PDM](pdmpublisher-task-updater.md) · [PDMDeploy](updateaddinswithcdpdm.md) · [Notes de version](pdmpublisher-task-release-notes.md)

Voir aussi · [Paramètres du thème](pdmpublisher-theme-settings.md)

## Assistance

[Créer un billet d’assistance](https://support.bluebyte.biz/). Indiquez la version de la tâche, le type de fichier source et tout message d’erreur dans votre billet.

[Assistance par courriel](mailto:support@bluebytesystemsinc.zohodesk.com) · [Dépannage et FAQ](pdmpublisherfaq.md)
