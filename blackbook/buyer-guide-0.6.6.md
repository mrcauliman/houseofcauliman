# BLΛCKBOOK 0.6.6 for Windows — how to check your download

This guide is for anyone who has never checked a download before. It takes a few minutes. You do not need to install anything.

**What is a fingerprint?** A SHA-256 fingerprint is a 64-character code calculated from a file. If even one tiny part of the file is different, the code comes out completely different. So if your file's fingerprint matches the official one below, your file is exactly the official file.

## Official fingerprints (published by House of Cauliman)
These are published on the official BLΛCKBOOK page, in the note "BLΛCKBOOK 0.6.6 for Windows: official fingerprints" (https://houseofcauliman.com/blackbook). Always compare against that page, not against a list that came inside your download.

- `BLACKBOOK.exe`: `bf484731366397baa53c6b897d03af03add248d45bf0a73f665aa07a7cf1f3ba`
- `SHA256SUMS` file: `1f768405bfd7d010cfd8a7fb9c317395c511133e050dc5e8079e2e098a97bb90`
- Standard release ZIP `BLACKBOOK-Windows.zip` (no receipt): `2af4a6a8c7070e4232e0958abf9259a1d8bd8dbc2e19eb842a87e40c8593d046`

`latest.json` (https://pay.houseofcauliman.com/blackbook/latest.json) lists only the fingerprint of the standard release ZIP. It is not the check to use for a personalized download.

## Before you start: open PowerShell in the right folder
PowerShell is a built-in Windows program where you type a command and press Enter.

1. Open File Explorer (the folder icon on your taskbar).
2. Go to the folder that holds the file you want to check. For the ZIP, that is usually **Downloads**. For the extracted files, it is the new folder you extracted into, the one that contains `BLACKBOOK.exe`.
3. Click once on the address bar at the top of the File Explorer window (where the folder path is shown). The path becomes highlighted.
4. Type `powershell` and press Enter. A blue or black window opens. It is already looking at that folder.
5. To run a command, copy it from this guide, paste it into the PowerShell window (right-click to paste), and press Enter.

PowerShell shows the fingerprint in capital letters. That is normal. Capital or small letters do not matter; compare the letters and numbers themselves.

## Which steps apply to you?
Official BLΛCKBOOK 0.6.6 downloads include signed receipts beginning **December 31, 2026, 9:31 PM PT**.

- **Downloaded BLΛCKBOOK before December 31, 2026, 9:31 PM PT?** If your copy is BLΛCKBOOK 0.6.5, the **standard ZIP** with no receipt, it does not change. The 0.6.6 fingerprints in this guide do not apply to it. Use the [legacy 0.6.5 fingerprints](https://houseofcauliman.com/blackbook/#verify-0-6-5) for that version. When you take your next official download on or after December 31, 2026, 9:31 PM PT, it will be BLΛCKBOOK 0.6.6 as a **personalized ZIP**; check that one with Part B and the Shared Steps.
- **Downloaded on or after December 31, 2026, 9:31 PM PT?** Whether you bought before or after then, your official download is BLΛCKBOOK 0.6.6 as a **personalized ZIP**, which includes a receipt. Read Part B, then do the Shared Steps.

Not sure which one you have? After you extract the download (Shared Step 1), look in the extracted folder. If it contains a file named `BLACKBOOK-RECEIPT.json`, follow the personalized ZIP steps (Part B). If it does not, follow the standard ZIP steps (Part A), which apply to the standard BLΛCKBOOK 0.6.6 release ZIP; if you have BLΛCKBOOK 0.6.5, use the [legacy 0.6.5 fingerprints](https://houseofcauliman.com/blackbook/#verify-0-6-5) instead. **The receipt file name only tells you which steps to follow. It is not proof that the download is genuine.** The checks below verify the files they cover.

---

## Part A. Standard ZIP (no receipt)

Part A applies to the standard BLΛCKBOOK 0.6.6 release ZIP without a receipt, for example a copy kept for reference. If your copy is BLΛCKBOOK 0.6.5, the 0.6.6 fingerprints below do not apply to it.

### Step A1. Check the ZIP file you downloaded
In the folder that holds `BLACKBOOK-Windows.zip`, open PowerShell and run:

    Get-FileHash -Algorithm SHA256 -LiteralPath "C:\Users\YourName\Downloads\BLACKBOOK-Windows.zip"

Replace `YourName` with your Windows user name, or use the path of the folder that holds your ZIP.

Compare the result with the published standard ZIP fingerprint:

    2af4a6a8c7070e4232e0958abf9259a1d8bd8dbc2e19eb842a87e40c8593d046

If it does not match, stop. Do not extract or open it, and contact @BlackBookWallet.

If it matches, continue with the **Shared Steps** below.

---

## Part B. Personalized ZIP (includes a receipt)

### Why the ZIP fingerprint will be different
Starting December 31, 2026, 9:31 PM PT, each official download adds one small file, `BLACKBOOK-RECEIPT.json`. It is a signed receipt for your purchase. BLΛCKBOOK does not read it. Because the receipt is different for each download, the SHA-256 fingerprint of the `BLACKBOOK-Windows.zip` file itself is unique to your download and is meant to be different from the standard release ZIP fingerprint `2af4a6a8…d046`. That difference is expected and does not mean your download is wrong.

So for a personalized ZIP, **do not judge it by the ZIP fingerprint**. Instead, check the files inside, starting with `SHA256SUMS`. The app files inside are unchanged: the extracted `BLACKBOOK.exe` and `SHA256SUMS` are exactly the same as in the standard release.

Go straight to the **Shared Steps** below.

---

## Shared Steps: check SHA256SUMS and the files it lists
Use these steps for both the standard ZIP and the personalized ZIP.

### Shared Step 1. Extract into a new empty folder
1. In File Explorer, create a new, empty folder, for example on your Desktop, and name it something like `BLΛCKBOOK check`. Using a new empty folder means no older files can get mixed in with this download.
2. Open the ZIP you downloaded, select all the files inside it, and copy them into that new empty folder. (Or right-click the ZIP, choose **Extract All...**, and change the destination to your new empty folder before choosing **Extract**.)

### Shared Step 2. Check that the folder contains exactly the expected files
A **standard ZIP** should contain exactly these:
- `BLACKBOOK.exe`
- `WebView2Loader.dll`
- `CHANGES.txt`
- `LICENSE-EULA.txt`
- `LICENSES\LicenseRef-HouseOfCauliman-Proprietary.txt` (a file inside the `LICENSES` folder)
- `NOTICE.txt`
- `READ ME FIRST.txt`
- `START-HERE.txt`
- `THIRD-PARTY-NOTICES.txt`
- `SHA256SUMS`

A **personalized ZIP** should contain all of the above, plus:
- `BLACKBOOK-RECEIPT.json` (the receipt; it is not listed in `SHA256SUMS`)

**Stop** if any expected file is missing, or if the folder contains anything unexpected, such as an extra file, an extra folder, or a program you did not expect. Do not open anything, and contact @BlackBookWallet.

### Shared Step 3. Check the SHA256SUMS file first
`SHA256SUMS` is a list of the official fingerprints for the other files in your download. Before you trust that list, check the list itself against the fingerprint published on the official page.

In the extracted folder, open PowerShell and run:

    Get-FileHash -Algorithm SHA256 -LiteralPath ".\SHA256SUMS"

Compare the result with the published `SHA256SUMS` fingerprint:

    1f768405bfd7d010cfd8a7fb9c317395c511133e050dc5e8079e2e098a97bb90

Only if it matches, continue to Shared Step 4. If it does not match, do not rely on the `SHA256SUMS` file, do not open the app, and contact @BlackBookWallet.

### Shared Step 4. Check BLACKBOOK.exe
In the same extracted folder, run:

    Get-FileHash -Algorithm SHA256 -LiteralPath ".\BLACKBOOK.exe"

It should match:

    bf484731366397baa53c6b897d03af03add248d45bf0a73f665aa07a7cf1f3ba

If it does not match, stop, do not open the app, and contact @BlackBookWallet.

### Shared Step 5. Check the other files listed in SHA256SUMS
In BLΛCKBOOK 0.6.6, `SHA256SUMS` lists 9 of the 10 files in the standard ZIP: `BLACKBOOK.exe`, `WebView2Loader.dll`, `CHANGES.txt`, `LICENSE-EULA.txt`, `LICENSES/LicenseRef-HouseOfCauliman-Proprietary.txt`, `NOTICE.txt`, `READ ME FIRST.txt`, `START-HERE.txt` and `THIRD-PARTY-NOTICES.txt`. It does not list itself, and it does not list `BLACKBOOK-RECEIPT.json`.

First check `WebView2Loader.dll`:

    Get-FileHash -Algorithm SHA256 -LiteralPath ".\WebView2Loader.dll"

Compare the result with the `WebView2Loader.dll` line in `SHA256SUMS`. Then, still in the extracted folder, check every other listed file against `SHA256SUMS` in one step:

    Get-Content -LiteralPath ".\SHA256SUMS" | ForEach-Object { $h,$n = $_ -split '  ',2; $a = (Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path "." $n)).Hash; if ($a -eq $h.ToUpper()) { "OK    $n" } else { "FAIL  $n" } }

Every line should start with `OK`. If any line says `FAIL`, stop, do not open the app, and contact @BlackBookWallet.

On its own, `SHA256SUMS` does not prove the download is genuine, because anyone who changed the ZIP could change `SHA256SUMS` too. That is why Shared Step 3 compares `SHA256SUMS` itself with the published `SHA256SUMS` fingerprint.

### Shared Step 6. Result

**If you checked a personalized ZIP:** If `SHA256SUMS`, `BLACKBOOK.exe` and every file listed in `SHA256SUMS` match, those files match the official BLΛCKBOOK 0.6.6 release. These checks don't verify the receipt.

**If you checked a standard ZIP:** If the ZIP file (Step A1), `SHA256SUMS`, `BLACKBOOK.exe` and every file listed in `SHA256SUMS` match, your download matches the official BLΛCKBOOK 0.6.6 release.

---

## Checking the receipt itself (optional)
The steps above check the app files. To also check that `BLACKBOOK-RECEIPT.json` was signed by House of Cauliman with the official receipt signing key `bb-2026-12`, use the separate note [BLΛCKBOOK 0.6.6: fingerprint and receipt verification](fingerprint-verification-0.6.6.md). That key signs receipts only. `BLACKBOOK.exe` is **not** Authenticode-signed, so Windows may show an "unknown publisher" warning; leave Windows security on and stop if a warning appears; contact @BlackBookWallet without sharing credentials.

## If you bought before December 31, 2026, 9:31 PM PT
- **Copies you already have do not change.** Nothing is added to or changed in a copy that is already on your computer or USB drive.
- **There is no new charge for the receipt.** Your next eligible official download, whether it is your first download or your 0.6.6 update, will be BLΛCKBOOK 0.6.6 and will include a receipt, at no extra cost. Sign in with the same Xaman wallet you used to buy.

## If anything is missing, unexpected, or does not match
Do not open or run the app. Contact @BlackBookWallet and tell them which file was missing, unexpected, or did not match.
