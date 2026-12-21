---
title: Abwicklung | Blecheinstellungen
description: Exportieren Sie die Abwicklung mit Biegelinien und Fertigungsdetails.
ms.topic: how-to
---

# Abwicklung

[Blecheinstellungen](export-sheet-metal-flat-pattern-dxf.md) → Abwicklung

![Ausgewählte Geometrie und Biegelinien](/images/pdmpublisher/screenshots/task-metal-flat.png)

Wählen Sie Flat pattern für die Abwicklung. Im Beispiel enthält Flat pattern geometry den Umriss und die Ausschnitte. Bend lines zeigt die Biegelinien. Deaktivieren Sie diese Option für reine Schnittkonturen.

Hidden edges ergänzt verdeckte Kanten und Sketches die Skizzen. Merge coplanar faces entfernt Grenzen zwischen angrenzenden Flächen in derselben Ebene. Library features und Forming tools übernehmen Bibliotheksfeatures und Formwerkzeuge. Bounding box zeigt ein Rechteck für den Materialbedarf.

Bei unterstützten Senkbohrungen aus dem Bohrungsassistenten übernimmt das erste Kontrollkästchen unter der Linie nur den kleineren Durchmesser. Das zweite ergänzt den Dateinamen um `-FlatPattern`, um Namenskonflikte mit Zeichnungen zu vermeiden.

Single file fasst die Körper zusammen. Separate file for each body erstellt eine Datei je Körper. Verwenden Sie diese Option bei mehreren Abwicklungen für Face oder Loops.

OK übernimmt Ihre Auswahl, Cancel verwirft sie und Reset defaults stellt die Vorgaben wieder her. Speichern Sie anschließend die Aufgabe.
