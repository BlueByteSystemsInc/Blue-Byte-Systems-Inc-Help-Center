---
title: PDM Aufgabe aktualisieren | PDMPublisher
ms.topic: how-to
ms.date: 12/19/2026
---

# PDM Aufgabe aktualisieren

Sie können PDMPublisher direkt in der PDM Verwaltung aktualisieren, ohne auf eine Benachrichtigung zu warten. Ihre Einstellungen bleiben erhalten. Sie benötigen die Berechtigung, Erweiterungen im Tresor zu bearbeiten.

1. Speichern Sie offene Änderungen in PDM, lassen Sie lokale Aufgaben abschließen und schließen Sie SOLIDWORKS.
2. Öffnen Sie in der PDM Verwaltung den gewünschten Tresor und die Liste der Erweiterungen.
3. Klicken Sie mit der rechten Maustaste auf PDMPublisher und wählen Sie Update PDMPublisher.

![Kontextmenü von PDMPublisher mit beiden Aktualisierungsbefehlen](/images/pdmpublisher/screenshots/task-update-menu.png)

Mit Update Settings… legen Sie fest, welche Benutzer und Gruppen Benachrichtigungen erhalten. Die Installation starten Sie über den Eintrag direkt darüber.

Prüfen Sie den Tresor und die Versionsnummern. Lesen Sie die [Versionshinweise](pdmpublisher-task-release-notes.md). Die Installation beendet lokale Aufgaben, PDM Programme und den Explorer und leert den lokalen Cache von PDMPublisher für diesen Tresor. Andere Computer werden nicht neu gestartet.

![Aktualisierungsfenster mit der Schaltfläche zum Neustart](/images/pdmpublisher/screenshots/task-update-install.png)

Klicken Sie auf Update and restart PDM und melden Sie sich bei Aufforderung an. Falls SOLIDWORKS noch geöffnet ist, schließen Sie es und versuchen Sie es erneut.

## Aktualisierung überprüfen

Im Beispiel wird Build 20261154 auf 20261155 aktualisiert. Warten Sie auf die Bestätigung, dass die installierten Dateien mit dem heruntergeladenen Paket übereinstimmen.

![Build 20261155 mit roter Abschlussmeldung](/images/pdmpublisher/screenshots/task-update-complete.png)

Die rote Meldung „Installation complete. You can close this dialog.“ bestätigt den Erfolg. Schließen Sie das Fenster, prüfen Sie die Version im Tresor unter den Erweiterungen und testen Sie die Veröffentlichung.

Fehlt der Befehl, verwenden Sie [PDMDeploy](updateaddinswithcdpdm.md) oder [importieren Sie die CEX](installingpdmaddins.md). Bei Fehlern [erstellen Sie ein Ticket](https://support.bluebyte.biz/) mit Versionsnummer und Fehlermeldung.
