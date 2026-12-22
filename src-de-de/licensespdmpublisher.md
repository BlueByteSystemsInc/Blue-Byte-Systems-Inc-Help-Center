---
title: "Lizenzierung | PDMPublisher"
description: "Aktivieren, Deaktivieren oder Anfordern einer PDMPublisher-Lizenz für SOLIDWORKS oder PDM Professional."
ms.date: 12/21/2026
ms.topic: conceptual
---

# Lizenzinformationen

<a id="pdmpublisher-for-solidworks"></a>
## PDMPublisher für SOLIDWORKS

PDMPublisher für SOLIDWORKS und die PDM Aufgabe verwenden unterschiedliche Lizenzschlüssel. [Den richtigen Lizenzschlüssel auswählen](pdmpublishersolidworks_license.md)

<a id="activate-a-solidworks-license"></a>
### Aktivieren Sie eine SOLIDWORKS Lizenz

1. Öffnen Sie PDMPublisher > License Key oder öffnen Sie PDMPublisher > Settings > License Key.
2. Kopieren Sie den Schlüssel aus der Bestellbestätigung für PDMPublisher für SOLIDWORKS in das Feld License key.
3. Wählen Sie **Activate**.
4. Bestätigen Sie, dass der Statusbereich eine aktive Lizenz meldet.

Wählen Sie **Deactivate** aus, bevor Sie eine Lizenz auf einen anderen Computer verschieben, den Computer ersetzen oder eine Systemänderung vornehmen, die sich auf die Maschinenidentität auswirken könnte.

Lizenzablaufzeiten werden in UTC gespeichert und verglichen, damit regionale Datumsformate und Zeitzonen die Gültigkeit nicht verändern. Die Oberfläche zeigt das Datum in der lokalen Zeit des Benutzers an.

<a id="community-edition"></a>
### Community Edition

Ohne eine aktivierte kostenpflichtige oder Testlizenz identifiziert die Seite die Limits der Community Edition:

- PDF, DXF und STEP nur Ausgabe.
- Bis zu fünf Referenzen pro Lauf.
- Premium-Einstellungen, einschließlich Exportstandorte nach Dateiformat, sind nicht verfügbar.

[Community / Premium](pdmpublishersolidworks_comparison.md)

<a id="pdmpublisher-for-pdm-professional"></a>
## PDMPublisher für PDM Professional

<a id="managing-a-license"></a>
### Verwalten einer Lizenz

Ihre Lizenz besteht aus einem **secret key**, das Ihnen in der * Bestell-E-Mail * zur Verfügung gestellt wurde.

Ihre Lizenz berechtigt Sie zur Nutzung von PDM Publisher:

- Für eine bestimmte Dauer.
- Eine Anzahl von Domains (Anzahl der Vaults, in denen Sie das Add-in installieren können).

Um Ihre Lizenz zu verwalten:

- Melden Sie sich über das PDM-Administrationstool in Ihren Tresor ein.
- *Rechtsklick* das Add-in vom **Add-ins**-Knoten und *auswählen* ***Manage license...**

<p align="center">
<img src="https://pdmpublisher.com/help/images/pdmpublisher_license_manager.png" alt="PDMPublisher license manager dialog" width="800">
</p>

<a id="activating-a-pdm-professional-license"></a>
### Aktivierung einer PDM Professional Lizenz

Um eine Lizenz zu aktivieren:
- *Enter* your license key and *click* ***Activate*** to consume the license from the **[previous step](#managing-a-license)**.

<a id="deactivating-a-pdm-professional-license"></a>
### Deaktivieren einer PDM Professional Lizenz

Um eine Lizenz zu deaktivieren:
- *Klick* * ***Deactivate*** im Lizenzmanager, um die Nutzung der Lizenz im angemeldeten Tresor zu stoppen.

<a id="reactivate-a-pdm-professional-license"></a>
### Reaktivieren einer PDM Professional Lizenz

Um die Lizenz zu reaktivieren, folgen Sie bitte diesen Anweisungen:

1. *Öffne* das PDM-Administrationstool.
2. *Erweitern* die Add-in-Knoten und *Rechtsklick* auf PDMPublisher.
3. *Klick* ***Manage license…**
4. * Geben Sie Ihren Lizenzschlüssel ein. Wenn Sie den gleichen Lizenzschlüssel nach Ablauf reaktivieren, müssen Sie den Lizenzschlüssel nicht erneut eingeben.
5. Klicken Sie auf **Activate**.
6. Ihr neues Ablaufdatum sollte erscheinen.
