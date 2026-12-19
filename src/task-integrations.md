---
title: Integrations Task Page | PDMPublisher | SOLIDWORKS PDM
description: Run a configured ERP connector after a successful PDMPublisher PDM Task publish job.
ms.date: 11/11/2026
ms.topic: how-to
---

# Integrations Task Page

Use **Integrations** to push published document items and selected PDM variables to an ERP connector after a successful PDM Task publish job.

> [!IMPORTANT]
> This page configures unattended **PDM Task** integration. For interactive Push and Pull inside SOLIDWORKS, see [ERP Sync](pdmpublishersolidworks_erp-sync.md).

![PDMPublisher PDM Task Integrations setup page](/images/pdmpublisher/screenshots/task-setup-integrations-20261012.png)

## Configure a Connection

1. Open the task in SOLIDWORKS PDM Administration and select Integrations.
2. Select PDM connector catalog, choose a connector, and select Download and use.
3. For a manually supplied connector, select Add connection and choose its ZIP or DLL instead.
4. Enter a connection name and configure the connector's server, credentials, and property mappings.
5. Select **Test connection**. A successful test verifies connectivity but does not publish ERP data.
6. Configure the same connection name under the Windows account that runs the task on every task host.
7. Enable **Sync published document items and mapped properties after successful publishing**.
8. Select whether an integration error should mark the PDM task as failed, then save the task.

Connections are encrypted for the current Windows user and stored locally under `%LOCALAPPDATA%\Blue Byte Systems Inc\PDMPublisher\TaskConnections`. Credentials are not included when task settings or profiles are exported.

## Connector downloads

The catalog lists connectors intended for the PDM task. The selected version, download address and checksum are saved with the task. Each task host downloads and verifies that package when needed, then reuses its local copy. Updating the catalog does not change an existing task's selected version; select the replacement package to update it.

Packages are stored under `%LOCALAPPDATA%\Blue Byte Systems Inc\PDMPublisher\TaskConnections\Connectors`. Downloads require HTTPS access to pdmpublisher.com. Credentials are separate: configure the same connection name under the Windows execution account on every host. Task profiles do not transfer passwords.

The task log records connector download, selected version, connection and processing steps supplied by the connector, followed by the result. Configured secrets are removed from connector messages.

## Settings

| Setting | Behavior |
| --- | --- |
| **Saved connection** | Selects the locally configured connector connection. The same name must exist for the task execution account on every host. |
| **PDM variables to include** | Comma-separated PDM variables added to each integration item. A configuration value overrides the matching `@` value. |
| **Mark the task failed if integration fails** | Reports the completed PDM task as failed when the connector Push fails. Published files are retained. |

## Run Behavior

- Integration runs only after publishing completes without output-copy or conversion failures.
- The connector receives document items, requested PDM variables, and the successfully published files associated with the current run.
- A failed Push is not retried automatically because the connector may have already updated part of the ERP data.
- When **Mark the task failed if integration fails** is cleared, the task keeps the publishing result and reports the integration failure in its status message.

## File Uploads and Limits

Enable file uploads in the selected connector only when required. PDMPublisher stages only files produced by the current run. Each item can provide only one output of a given format; ambiguous duplicate formats stop the integration.

The PDM Task integration does not currently support thumbnail uploads, generated part-number write-back, hierarchical ERP BOM synchronization, or PDM part-number write-back. Disable connector settings that require thumbnails or generated part numbers.

## Troubleshooting

| Message or symptom | Check |
| --- | --- |
| Connection is unavailable | Sign in as the task execution account and configure the same connection name on that host. |
| Connector DLL is missing | For a catalog connector, check download access and package verification. For a manual connector, restore its DLL and dependencies at the saved path. The task supplies the ERP contract. |
| Integration was skipped | Review the publish result first; integration does not run after publishing failures. |
| Push failed after files were created | Review the connector and ERP system before retrying. The first attempt may have made partial ERP changes. |
| No attachment was found | Confirm that the required extension was selected and successfully published for every item. |

For connector-specific credentials and mappings, use the documentation for the selected [ERPNext](pdmpublishersolidworks_erpnext-connector.md), [Odoo](pdmpublishersolidworks_odoo-connector.md), or [Business Central](pdmpublishersolidworks_business-central-connector.md) connector.
