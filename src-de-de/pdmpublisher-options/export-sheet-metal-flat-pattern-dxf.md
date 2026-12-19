---
title: Einstellungen für den Blechexport | PDMPublisher
description: Blechteile als DXF oder DWG exportieren
ms.date: 12/19/2026
ms.topic: reference
---

# Einstellungen für den Blechexport

Öffnen Sie die Aufgabe in der PDM Administration und wählen Sie Publish. Aktivieren Sie unter Specialized exports die Option Export sheet metal parts to DXF or DWG und öffnen Sie Sheet Metal Settings. Wählen Sie oben rechts DXF oder DWG.

Wählen Sie DXF, um nur Außenkonturen oder nur Innenkonturen zu exportieren oder eine Achse zu spiegeln. DWG exportiert alle Konturen ohne Spiegelung. Falls SOLIDWORKS einen Fehler beim DWG Export meldet, versuchen Sie es mit DXF.

## Abwicklung

![Ausgewählte Geometrie und Biegelinien](/images/pdmpublisher/screenshots/task-metal-flat.png)

Wählen Sie Flat pattern für die Abwicklung. Im Beispiel enthält Flat pattern geometry den Umriss und die Ausschnitte. Bend lines zeigt die Biegelinien. Deaktivieren Sie diese Option für reine Schnittkonturen.

Hidden edges ergänzt verdeckte Kanten und Sketches die Skizzen. Merge coplanar faces entfernt Grenzen zwischen angrenzenden Flächen in derselben Ebene. Library features und Forming tools übernehmen Bibliotheksfeatures und Formwerkzeuge. Bounding box zeigt ein Rechteck für den Materialbedarf.

Bei unterstützten Senkbohrungen aus dem Bohrungsassistenten übernimmt das erste Kontrollkästchen unter der Linie nur den kleineren Durchmesser. Das zweite ergänzt den Dateinamen um `-FlatPattern`, um Namenskonflikte mit Zeichnungen zu vermeiden.

Single file fasst die Körper zusammen. Separate file for each body erstellt eine Datei je Körper. Verwenden Sie diese Option bei mehreren Abwicklungen für Face oder Loops.

## Fläche

![Benannte Fläche mit leerem Namensfeld](/images/pdmpublisher/screenshots/task-metal-face.png)

Face exportiert eine ebene Fläche mit Ausschnitten. Flat pattern fixed face verwendet die beim Abwickeln feststehende Fläche. Largest planar face erfordert eine eindeutig größte ebene Fläche. Bei Gleichstand wählen Sie die feststehende Fläche oder Named face.

Tragen Sie im gezeigten Feld Face name den in SOLIDWORKS vergebenen Namen ein, etwa `LASER_FACE`. Ist die Auswahl nicht eindeutig, überspringt die Aufgabe diesen Export und nennt Datei und Konfiguration.

## Konturen

![Feststehende Fläche mit zwei Bohrungen und einem Langloch](/images/pdmpublisher/screenshots/task-metal-loops.png)

Wählen Sie Loops und dieselbe Regel zur Flächenauswahl. Outer loop only exportiert nur den Außenumriss, Inner loops only nur die beiden Bohrungen und das Langloch. Beide Optionen erfordern DXF. All loops umfasst den Umriss und alle drei Ausschnitte als DXF oder DWG.

## Modellansichten

![Standardansichten und Eingabe einer gespeicherten Ansicht](/images/pdmpublisher/screenshots/task-metal-views.png)

Wählen Sie unter Model views mindestens eine Ansicht der aktiven Konfiguration. Geben Sie für eine gespeicherte Ansicht den Namen unter Custom view name ein und klicken Sie auf Add view. Diese Ansicht muss in jedem Teil vorhanden sein.

Also export a flat pattern for each body ergänzt die Abwicklungen. Single file fasst Ansichten zusammen. Separate file for each view erstellt je Ansicht eine Datei mit dem Ansichtsnamen.

## Erweiterte Einstellungen

![Ausgegraute Optionen bei deaktivierter Überschreibung](/images/pdmpublisher/screenshots/task-metal-advanced.png)

Öffnen Sie Advanced settings. Lassen Sie Override SOLIDWORKS export preferences deaktiviert, um die Einstellungen des Aufgabenrechners zu verwenden. Aktivieren Sie die Option, um die ausgegrauten Felder zu bearbeiten.

Wählen Sie passend zur Zielsoftware R2018, R2013, R2010 oder R2007. Behalten Sie die Modellausrichtung bei oder spiegeln Sie X oder Y für DXF. Wählen Sie AutoCAD STANDARD oder TrueType für die Schrift und AutoCAD oder SOLIDWORKS für die Linienstile.

Aktivieren Sie Use a custom mapping file und wählen Sie mit Browse eine Datei für die Zuordnung zu Layern aus. Der Aufgabenrechner muss die Datei lesen können.

Merge nearby endpoints verbindet Endpunkte innerhalb einer positiven Toleranz in Millimetern. Splines erhält Kurven, Polylines erzeugt gerade Segmente.

### Eigene Zuordnungsdatei

Aktivieren Sie Override SOLIDWORKS export preferences und Use a custom mapping file. Mit Browse wählen Sie einen festen Pfad. Der Pfeil im Feld bietet dieselben Platzhalter wie Export Location und Filename.

![Stammordner des Tresors mit dem Pfad zu Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Wählen Sie Vault root folder und geben Sie dahinter `\Standards\Laser.map` ein. Die Aufgabe speichert folgende Vorlage.

`(VaultRootFolder)\Standards\Laser.map`

Die Aufgabe ermittelt den Pfad für jede Konfiguration auf dem Aufgabenrechner. Beim lokalen Stammordner `C:\Projects` ergibt sich `C:\Projects\Standards\Laser.map`. Prüfen Sie bei einem Fehler den angezeigten Pfad und die Leserechte des Aufgabenkontos.

OK übernimmt Ihre Auswahl, Cancel verwirft sie und Reset defaults stellt die Vorgaben wieder her. Speichern Sie anschließend die Aufgabe.

In PDMPublisher für SOLIDWORKS verwenden Sie Flat Pattern Settings für die Ausgabe der Abwicklung als DXF.
