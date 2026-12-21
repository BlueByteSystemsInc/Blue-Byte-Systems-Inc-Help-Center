---
title: PDM Aufgabe im Überblick
description: PDMPublisher PDM Task veröffentlicht SOLIDWORKS Dateien aus SOLIDWORKS PDM automatisch als PDF, STEP, DXF und in weiteren Formaten. Sie können Anmerkungen hinzufügen, Bedingungen festlegen, PDF Dokumente zusammenführen und die Veröffentlichung planen.
ms.date: 12/18/2026
ms.topic: overview
---

# PDMPublisher PDM Task

PDMPublisher PDM Task veröffentlicht SOLIDWORKS Dateien aus SOLIDWORKS PDM automatisch als PDF, STEP, DXF und in weiteren Formaten. Sie können Anmerkungen hinzufügen, Bedingungen festlegen, PDF Dokumente zusammenführen und die Veröffentlichung planen.

![Einstellungen für die Veröffentlichung in der PDM Verwaltung](/images/pdmpublisher/screenshots/task-publish-output.png)

[Kurzdemo ansehen](pdmpublisherdemo.md) · [PDMPublisher für SOLIDWORKS](pdmpublishersolidworks.md)

## Erste Schritte

### 1. Voraussetzungen

Verwenden Sie mindestens SOLIDWORKS PDM Professional 2018 SP0. Installieren Sie auf jedem ausführenden Computer die in der Aufgabe gewählte Version von SOLIDWORKS für SOLIDWORKS Dateien, Word oder Excel für die entsprechenden Office Dokumente und Autodesk Inventor für Inventor Dateien. Für HTML benötigen Sie eDrawings Professional.

Das Aufgabenkonto muss die Quelldateien öffnen und Dateien im Zielordner hinzufügen oder bearbeiten können. Prüfen Sie bei aktivierter Protokollierung auch den Zugriff auf den Protokollordner.

### 2. Installation

Installieren Sie PDMPublisher mit [PDMDeploy](updateaddinswithcdpdm.md) im Tresor. Folgen Sie für die [Testversion](pdmpublishertrial.md) den Anweisungen in der Bestätigung. Nach dem Kauf finden Sie diese auch in der Bestellbestätigung.

Für die [manuelle Installation](installingpdmaddins.md) laden Sie die CEX Datei herunter und öffnen die Eigenschaften in Windows. Wählen Sie gegebenenfalls Zulassen. Klicken Sie auf OK und importieren Sie die Datei in der PDM Verwaltung.

### 3. Lizenz aktivieren

Klicken Sie nach dem Hinzufügen zum Tresor mit der rechten Maustaste auf PDMPublisher und wählen Sie Manage license. Geben Sie den Lizenzschlüssel aus der Bestätigung ein und klicken Sie auf Activate. [Lizenzverwaltung](licensespdmpublisher.md).

### 4. Erste Aufgabe einrichten

1. Öffnen Sie den Tresor in der PDM Verwaltung. Klicken Sie mit der rechten Maustaste auf Aufgaben und wählen Sie Neue Aufgabe.
2. Benennen Sie die Aufgabe, wählen Sie PDMPublisher und die ausführenden Computer aus.
3. Wählen Sie unter Publish die Eingabedateien, Ausgabeformate, den Ordner und den Dateinamen. Prüfen Sie bei Baugruppen das Stücklistenlayout.
4. Prüfen Sie die Aufgabe vor dem Speichern mit [Assistant](pdmpublisher-assistant.md).
5. Speichern Sie die Aufgabe und testen Sie eine Beispieldatei. Prüfen Sie das Ergebnis vor der Zeitplanung.

[Weitere Formate](propertiespagepdmpublisher.md) · [Einstellungen für die Veröffentlichung in der PDM Verwaltung](options.md)

## Unterstützte Formate

| Format | Quelldateien | Voraussetzungen und Hinweise |
| --- | --- | --- |
| PDF (`.pdf`) | Zeichnungen, Word Dokumente und Excel Arbeitsmappen | Wählen Sie PDF für ein normales Dokument. |
| 3D PDF (`.pdf`) | Teile und Baugruppen | Wählen Sie 3D PDF für ein interaktives Modell. |
| DXF (`.dxf`), DWG (`.dwg`) | Zeichnungen und Blechteile | Öffnen Sie bei Blechteilen die [Blecheinstellungen](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). |
| eDrawings (`.eprt`, `.easm`, `.edrw`) | Teile, Baugruppen und Zeichnungen | Die Erweiterung richtet sich nach dem Quelltyp. |
| STEP (`.step`), IGES (`.igs`), STL (`.stl`), Parasolid (`.x_t`, `.x_b`), ACIS (`.sat`) | Modelle | Die Auswahl hängt von der Quelle und den installierten Konvertern ab. |
| HTML (`.html`) | Unterstützte SOLIDWORKS Dateien | Erfordert eDrawings Professional. |
| PNG (`.png`), JPEG (`.jpg`), TIFF (`.tif`), BMP (`.bmp`), XAML (`.xaml`), Illustrator (`.ai`), Photoshop (`.psd`) | Unterstützte SOLIDWORKS Dateien | Prüfen Sie die [Dateiformate](pdmpublisher-options/file-formats.md). |
| 3D XML (`.3dxml`), 3MF (`.3mf`), IFC (`.ifc`), Universal 3D (`.u3d`), VRML (`.wrl`), VDAFS (`.vda`), CATIA Graphics (`.cgr`), HCG (`.hcg`), HOOPS (`.hsf`) | Modelle | Die Auswahl hängt von der Quelle und den installierten Konvertern ab. |

## Unterstützte Eingabedateien

SOLIDWORKS (`.sldprt`, `.sldasm`, `.slddrw`). Teile, Baugruppen und Zeichnungen. Legen Sie fest, wie die Aufgabe Referenzen behandelt.

Microsoft Office (`.doc`, `.docx`, `.xls`, `.xlsx`, `.xlsm`). Word Dokumente und Excel Arbeitsmappen für die Ausgabe als PDF.

Autodesk Inventor (`.ipt`, `.iam`, `.idw`, `.dwg`). Teile, Baugruppen und Zeichnungen. Aktivieren Sie Inventor auf jedem ausführenden Computer und wählen Sie die entsprechenden Eingabetypen.

## Aufgabe aktualisieren

Klicken Sie in der PDM Verwaltung mit der rechten Maustaste auf PDMPublisher und wählen Sie Update PDMPublisher. Folgen Sie den Anweisungen und prüfen Sie die installierte Version im Tresor.

[PDM Aufgabe aktualisieren](pdmpublisher-task-updater.md) · [PDMDeploy](updateaddinswithcdpdm.md) · [Versionshinweise](pdmpublisher-task-release-notes.md)

Siehe auch · [Designeinstellungen](pdmpublisher-theme-settings.md)

## Support

[Supportticket erstellen](https://support.bluebyte.biz/). Geben Sie die Version der Aufgabe, den Quelldateityp und alle Fehlermeldungen im Ticket an.

[Support per Mail](mailto:support@bluebytesystemsinc.zohodesk.com) · [Fehlerbehebung und FAQ](pdmpublisherfaq.md)
