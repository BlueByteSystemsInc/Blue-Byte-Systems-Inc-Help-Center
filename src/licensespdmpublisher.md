---
title: Licensing | PDMPublisher
description: Open SOLIDWORKS PDM Administration, sign in to your vault and activate PDMPublisher, or manage your SOLIDWORKS license.
ms.date: 12/20/2026
ms.topic: conceptual
---

# License Information

Choose [PDM Professional](#pdmpublisher-for-pdm-professional) to manage a vault license or [SOLIDWORKS](#pdmpublisher-for-solidworks) to manage a license on this computer.

## PDMPublisher for PDM Professional

The PDM Task license belongs to a vault. Have your order or trial email ready and check which vault you want to activate.

### Managing a License

1. On a computer with the SOLIDWORKS PDM Professional client, open the Windows Start menu.
2. Open the SOLIDWORKS PDM folder and select Administration. The window title should read SOLIDWORKS PDM Administration.
3. In the left pane, expand the archive server if it appears above your vault. Double click the vault where you installed PDMPublisher.
4. If PDM prompts you to log in, enter the vault Admin credentials or use a PDM account with permission to manage add-ins. Select Log In. If PDM signs you in automatically, check the account name in parentheses beside the vault.
5. Expand the vault, then expand Add-ins. Find PDMPublisher followed by its version number.
6. Right click PDMPublisher and select Manage license. The Product License window opens.

![SOLIDWORKS PDM Administration with the vault expanded and Manage license on the PDMPublisher menu](../images/pdmpublisher/screenshots/task-update-menu.png)

Already signed in through File Explorer? Open your local vault view and select Tools > Administration. If the vault opens automatically, continue at step 5.

### Activating a PDM Professional License

1. Enter the company name and license key from your order or trial email.
2. Select Activate.
3. Confirm that the message shows a license in the vault and check its expiry date.

![Product License window with Company name, License key, activation status and Activate](../images/pdmpublisher_license_manager.png)

### Deactivating a PDM Professional License

Open [Manage license](#managing-a-license) for the vault you want to deactivate. Select Deactivate to release its license.

### Reactivate a PDM Professional License

After renewal, open [Manage license](#managing-a-license). If the same key is already saved, leave it in place. If you received a replacement key, enter it. Select Activate and check the new expiry date. Dates appear in your local time.

### If you cannot find Manage license

* If you cannot see the vault or Add-ins, ask your PDM administrator to check the server connection and your account permissions.
* If PDMPublisher is missing under Add-ins, confirm the vault name and check the [installation instructions](pdmpublisher.md#2-install).
* If you see the task properties, close that window and return to Add-ins under the vault. The license command is on the PDMPublisher menu there.

If you still need help, [create a support ticket](https://support.bluebyte.biz/). Include the message you see and hide your license key in any screenshot.

## PDMPublisher for SOLIDWORKS

Open PDMPublisher > License Key, or open PDMPublisher > Settings > License Key.

![PDMPublisher for SOLIDWORKS License Key page](/images/pdmpublisher/solidworks/license-community-20260908.png)

| Control | What it does |
| --* | --* |
| Company name | Identifies the company associated with the license. |
| License key | Accepts the key supplied with the order or trial. |
| Eye button | Temporarily shows or hides the entered license key. |
| Activate | Activates the entered license on this computer. |
| Deactivate | Releases an active license from this computer. It is unavailable until a license is active. |
| Buy license(s) | Opens the PDMPublisher purchase page. |
| Request New Trial | Opens the trial license request page. |

### Activate a SOLIDWORKS License

1. Enter the Company name exactly as supplied with the license.
2. Paste the License key.
3. Select Activate.
4. Confirm that the status area reports an active license.

Select Deactivate before moving a license to another computer, replacing the computer, or making a system change that could affect the machine identity.

License expiry instants are stored and compared in UTC so regional date formats and time zones do not change license validity. The interface displays the expiry date in the current user's local time.

### Community Edition

Community Edition has the following limits.

* PDF, DXF, and STEP output only.
* Up to five references per run.
* Premium settings, including export locations by file format, are unavailable.

Use Request New Trial to evaluate the premium features, or see [Get a trial](pdmpublishertrial.md).
