---
title: Vérifier une tâche avec Assistant
description: Vérifiez les paramètres de publication et les droits d’accès avant de lancer la tâche.
ms.date: 12/20/2026
ms.topic: how-to
---

# Vérifier une tâche avec Assistant

Assistant examine les paramètres actuels de Publish, y compris les modifications non enregistrées. La vérification ne lance pas la tâche et ne crée aucun fichier.

## Lancer les vérifications

1. Dans SOLIDWORKS PDM Administration, connectez-vous au coffre, développez Tasks et ouvrez la tâche PDMPublisher.
2. Configurez Publish, puis ouvrez Assistant. Le compte connecté est sélectionné par défaut. Si vous pouvez modifier les tâches, vous pouvez tester un autre utilisateur. Si la commande est masquée dans l’Explorateur, ce champ est masqué aussi.
3. Vérifiez le compte d’exécution défini dans Execute task as user sur la page Add-in. Le choix de l’utilisateur qui lance la tâche ne modifie pas ce compte.
4. Utilisez Browse pour choisir des fichiers du coffre, puis Run checks. Sans fichier, vous pouvez quand même vérifier les paramètres.

![Exemple de correction PDF et d’avertissement DXF](https://pdmpublisher.com/help/images/pdmpublisher/screenshots/task-assistant.png)

[Voir les résultats en mode sombre](https://pdmpublisher.com/help/images/pdmpublisher/screenshots/task-assistant.dark.png)

## Comprendre les résultats

Sélectionnez une ligne pour afficher son explication. Les échecs s’ouvrent automatiquement. Le crochet vert indique une réussite, la croix rouge un échec et le point d’exclamation orange un avertissement. L’icône grise indique une vérification à effectuer manuellement ou des renseignements manquants.

* Vérifiez les extensions admises, les formats de sortie, le nom du fichier et chaque dossier de destination. Une liste vide accepte toutes les extensions d’entrée.
* Pour les annotations actives, vérifiez le contenu, la taille et les feuilles. Pour les conditions actives, vérifiez la comparaison, la valeur et la variable requise. Le résultat ne prédit pas si le fichier satisfait à la règle.
* Confirmez dans Permissions que l’utilisateur ou son groupe peut lancer la tâche. Vérifiez aussi les transitions et la planification si la commande est masquée.
* Vérifiez l’accès en lecture aux fichiers sources. Pour un autre compte, confirmez les droits effectifs sur le dossier et l’état du flux de travail.
* Pour un assemblage avec références ou PDF fusionné, vérifiez la [nomenclature](pdmpublisher-options/template.md) et les versions des composants.
* Le compte d’exécution doit pouvoir ajouter des fichiers au [dossier des journaux](pdmpublisher-options/log-folder-vault-only.md) et créer ou modifier les sorties. Hors du coffre, vérifiez les droits Windows du poste d’exécution.

## Corriger les paramètres

Pour une table des matières, Fix active Adobe PDF et Merge PDFs. Pour une pièce dépliée, Fix active la [mise à plat](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). Conservez vos paramètres si vous souhaitez uniquement des dessins ou des contours.

Confirmez la correction, vérifiez les nouveaux résultats et enregistrez la tâche. Fix ne modifie aucun droit. Utilisez Copy report pour joindre les explications à un [billet de soutien](https://support.bluebyte.biz/).
