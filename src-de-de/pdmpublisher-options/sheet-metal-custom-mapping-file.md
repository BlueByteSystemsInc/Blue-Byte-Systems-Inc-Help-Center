---
title: Eigene Zuordnungsdatei | Blecheinstellungen
description: Ordnen Sie Elemente über einen festen Dateipfad oder einen Tresorplatzhalter den Layern zu.
ms.topic: how-to
---

# Eigene Zuordnungsdatei

[Blecheinstellungen](export-sheet-metal-flat-pattern-dxf.md) → [Erweiterte Einstellungen](sheet-metal-advanced-settings.md) → Eigene Zuordnungsdatei

Aktivieren Sie Override SOLIDWORKS export preferences und Use a custom mapping file. Mit Browse wählen Sie einen festen Pfad. Der Pfeil im Feld bietet dieselben Platzhalter wie Export Location und Filename.

![Stammordner des Tresors mit dem Pfad zu Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Wählen Sie Vault root folder und geben Sie dahinter `\Standards\Laser.map` ein. Die Aufgabe speichert folgende Vorlage.

`(VaultRootFolder)\Standards\Laser.map`

Die Aufgabe ermittelt den Pfad für jede Konfiguration auf dem Aufgabenrechner. Beim lokalen Stammordner `C:\Projects` ergibt sich `C:\Projects\Standards\Laser.map`. Prüfen Sie bei einem Fehler den angezeigten Pfad und die Leserechte des Aufgabenkontos.

OK übernimmt Ihre Auswahl, Cancel verwirft sie und Reset defaults stellt die Vorgaben wieder her. Speichern Sie anschließend die Aufgabe.
