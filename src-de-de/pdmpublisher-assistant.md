---
title: Aufgabe mit Assistant prüfen
description: Prüfen Sie vor der Veröffentlichung die Einstellungen und Zugriffsrechte.
ms.date: 12/20/2026
ms.topic: how-to
---

# Aufgabe mit Assistant prüfen

Assistant prüft die aktuellen Einstellungen unter Publish einschließlich ungespeicherter Änderungen. Die Prüfung startet die Aufgabe nicht und erstellt keine Dateien.

## Prüfung starten

1. Melden Sie sich in SOLIDWORKS PDM Administration am Tresor an. Öffnen Sie unter Tasks die Aufgabe für PDMPublisher.
2. Wechseln Sie von Publish zu Assistant. Vorgabe ist der angemeldete Benutzer. Wer Aufgaben ändern darf, kann einen anderen Benutzer auswählen. Ist der Befehl im Explorer ausgeblendet, entfällt die Auswahl.
3. Prüfen Sie das Ausführungskonto unter Add-in > Execute task as user. Die Auswahl des startenden Benutzers ändert dieses Konto nicht.
4. Wählen Sie mit Browse Dateien aus dem Tresor und klicken Sie auf Run checks. Ohne Dateien lassen sich die Einstellungen ebenfalls prüfen.

![Beispiel mit PDF-Korrektur und DXF-Warnung](https://pdmpublisher.com/help/images/pdmpublisher/screenshots/task-assistant.png)

[Beispiel im dunklen Modus](https://pdmpublisher.com/help/images/pdmpublisher/screenshots/task-assistant.dark.png)

## Ergebnisse lesen

Öffnen Sie eine Zeile für die Erklärung. Fehler werden automatisch aufgeklappt. Ein grüner Haken bedeutet bestanden, ein rotes Kreuz bedeutet fehlgeschlagen. Orange kennzeichnet eine Warnung. Bei einem grauen Symbol fehlen Angaben oder eine manuelle Prüfung ist nötig.

* Prüfen Sie Eingabeformate, Ausgabeformate, Dateinamen und Zielordner je Dateiendung. Eine leere Eingabeliste erlaubt alle Dateiendungen.
* Aktive Anmerkungen benötigen Inhalt, Größe und gegebenenfalls Blattnamen. Prüfen Sie bei aktiven Bedingungen Vergleich, Wert und gegebenenfalls Variable. Die Prüfung wertet die Regel nicht anhand der Datei aus.
* Prüfen Sie unter Permissions, ob der Benutzer oder seine Gruppe die Aufgabe starten darf. Bei ausgeblendetem Befehl prüfen Sie den Übergang oder Zeitplan.
* Prüfen Sie den Lesezugriff auf Quelldateien. Bestätigen Sie für andere Konten die effektiven Rechte für Ordner und Workflowstatus.
* Bei Baugruppen mit Referenzen oder zusammengeführter PDF prüfen Sie das [Stücklistenlayout](pdmpublisher-options/template.md) und die Komponentenversionen.
* Das Ausführungskonto muss Dateien im [Protokollordner](pdmpublisher-options/log-folder-vault-only.md) hinzufügen und Ausgaben erstellen oder aktualisieren dürfen. Außerhalb des Tresors gelten die Windowsrechte auf dem Aufgabenrechner.

## Einstellungen korrigieren

Für ein Inhaltsverzeichnis aktiviert Fix Adobe PDF und Merge PDFs. Für Blechteile aktiviert Fix die [Abwicklung](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). Wenn Sie nur Zeichnungen oder Konturen benötigen, behalten Sie die bisherige Einstellung bei.

Bestätigen Sie die Korrektur, prüfen Sie die neuen Ergebnisse und speichern Sie die Aufgabe. Fix ändert keine Rechte. Mit Copy report kopieren Sie die Erklärungen für eine [Supportanfrage](https://support.bluebyte.biz/).
