---
title: Mettre à jour la tâche PDM | PDMPublisher
ms.topic: how-to
ms.date: 12/19/2026
---

# Mettre à jour la tâche PDM

Vous pouvez mettre à jour PDMPublisher directement dans Administration PDM sans attendre un avis. Vos paramètres de tâche sont conservés. Vous devez pouvoir modifier les compléments du coffre.

1. Enregistrez les modifications dans PDM, attendez la fin des tâches locales et fermez SOLIDWORKS.
2. Dans Administration PDM, développez le coffre voulu, puis la liste des compléments.
3. Cliquez sur PDMPublisher avec le bouton droit et choisissez Update PDMPublisher.

![Menu de PDMPublisher avec les deux commandes de mise à jour](/images/pdmpublisher/screenshots/task-update-menu.png)

Update Settings… permet de choisir les utilisateurs et les groupes qui recevront les avis. Pour installer une mise à jour, utilisez la commande juste au dessus.

Vérifiez le coffre et les versions indiquées. Consultez les [notes de version](pdmpublisher-task-release-notes.md). L’installation ferme les clients PDM locaux et l’Explorateur de fichiers, arrête les tâches locales et vide le cache de PDMPublisher pour ce coffre. Les autres postes ne redémarrent pas.

![Fenêtre de mise à jour et bouton de redémarrage](/images/pdmpublisher/screenshots/task-update-install.png)

Cliquez sur Update and restart PDM et ouvrez une session si nécessaire. Si un message demande de fermer SOLIDWORKS, fermez le logiciel et réessayez.

## Vérifier la mise à jour

Dans cet exemple, la version 20261154 passe à 20261155. Attendez la confirmation que les fichiers installés correspondent au téléchargement.

![Version 20261155 vérifiée et message de fin en rouge](/images/pdmpublisher/screenshots/task-update-complete.png)

Le message rouge « Installation complete. You can close this dialog. » confirme la réussite. Fermez la fenêtre, vérifiez la version dans les compléments du coffre et lancez une publication de test.

Si la commande est absente, utilisez [PDMDeploy](updateaddinswithcdpdm.md) ou [importez le fichier CEX](installingpdmaddins.md). En cas d’échec, [créez un billet](https://support.bluebyte.biz/) avec la version et le message d’erreur.
