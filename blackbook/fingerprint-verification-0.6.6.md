# BLΛCKBOOK 0.6.6 for Windows: official fingerprints and receipt verification

## Official values (BLΛCKBOOK 0.6.6, marketed as BLΛCKBOOK 2.0)

| Item | Bytes | SHA-256 |
|---|---:|---|
| Standard release ZIP `BLACKBOOK-Windows.zip` (no receipt) | 6,689,557 | `2af4a6a8c7070e4232e0958abf9259a1d8bd8dbc2e19eb842a87e40c8593d046` |
| `BLACKBOOK.exe` | 16,774,656 | `bf484731366397baa53c6b897d03af03add248d45bf0a73f665aa07a7cf1f3ba` |
| `SHA256SUMS` | 776 | `1f768405bfd7d010cfd8a7fb9c317395c511133e050dc5e8079e2e098a97bb90` |

Receipt signing key (receipts only, **not** Authenticode):
- Key id: `bb-2026-12`
- Public key fingerprint (SHA-256 of the DER SPKI public key): `ea30110e86de165d0685dc3fae4b45060400301196ed02c29a241eda66c808d8`
- Public key:
  ```
  -----BEGIN PUBLIC KEY-----
  MCowBQYDK2VwAyEA4oiPOfrjd/eUiJeDNUi5M3tPXrcAVYYSyTrcqeNMifg=
  -----END PUBLIC KEY-----
  ```

**`BLACKBOOK.exe` is NOT Authenticode-signed.** Windows SmartScreen may show a "Windows protected your PC" / unknown publisher warning. Leave security settings on and stop if a warning appears; contact @BlackBookWallet. Fingerprint checks do not override security controls.

## Part 1. Plain PowerShell checks (Windows PowerShell 5.1, built in)

Open PowerShell in the folder that holds the file (File Explorer address bar, type `powershell`, Enter). Do not use `-ExecutionPolicy Bypass`.

1. **Standard ZIP only** (no `BLACKBOOK-RECEIPT.json` inside): check the ZIP file itself.
   ```
   (Get-FileHash -Algorithm SHA256 -LiteralPath ".\BLACKBOOK-Windows.zip").Hash.ToLower()
   ```
   It must be `2af4a6a8c7070e4232e0958abf9259a1d8bd8dbc2e19eb842a87e40c8593d046`.
   A **personalized ZIP** contains `BLACKBOOK-RECEIPT.json`, so its own ZIP fingerprint is different for every download. That is expected. Check it with Part 2 instead.

2. Extract the ZIP into a new empty folder, open PowerShell there, and check the list and the app:
   ```
   (Get-FileHash -Algorithm SHA256 -LiteralPath ".\SHA256SUMS").Hash.ToLower()
   (Get-FileHash -Algorithm SHA256 -LiteralPath ".\BLACKBOOK.exe").Hash.ToLower()
   Get-Content -LiteralPath ".\SHA256SUMS" | ForEach-Object { $h,$n = $_ -split '  ',2; $a = (Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path "." $n)).Hash; if ($a -eq $h.ToUpper()) { "OK    $n" } else { "FAIL  $n" } }
   ```
   `SHA256SUMS` must be `1f768405bfd7d010cfd8a7fb9c317395c511133e050dc5e8079e2e098a97bb90`, `BLACKBOOK.exe` must be `bf484731366397baa53c6b897d03af03add248d45bf0a73f665aa07a7cf1f3ba`, and all 9 lines must say `OK`.

3. If anything does not match, do not open the app. Contact @BlackBookWallet.

## Part 2. Receipt check for a personalized ZIP

Windows PowerShell 5.1 has no built-in Ed25519 signature check, and the receipt check must also rebuild the original release ZIP by removing `BLACKBOOK-RECEIPT.json` exactly. The [receipt verifier script](verify-blackbook-receipt-0.6.6.ps1) does both in plain PowerShell, with no installs and no internet. It checks:
1. the public key fingerprint is `ea30110e…08d8`;
2. `BLACKBOOK-RECEIPT.json` is the last file in the ZIP and the ZIP holds exactly the 10 release files plus the receipt;
3. the ZIP with the receipt removed is byte-for-byte the official release ZIP `2af4a6a8…d046`;
4. the receipt fields are well formed, `keyId` is `bb-2026-12`, `version` is `0.6.6`, and the receipt names this release;
5. the Ed25519 signature is valid for the official public key.

How to run it safely, without changing the execution policy:
- Download `verify-blackbook-receipt-0.6.6.ps1` from this official page and place it beside your `BLACKBOOK-Windows.zip`. Check its SHA-256 using `Get-FileHash -Algorithm SHA256 -LiteralPath ".\verify-blackbook-receipt-0.6.6.ps1"`. It must match `09502c8c304af3fbd735f8c3fc43a5a9a7a946eb54e874390825b87b4540017d`. If it does not, stop. Open PowerShell in that folder.
- If Windows marks the script blocked, do not bypass protection; contact @BlackBookWallet.
- Run it in the current window only:
  ```
  powershell -NoProfile -File ".\verify-blackbook-receipt-0.6.6.ps1" -ZipPath ".\BLACKBOOK-Windows.zip"
  ```
  Use your existing PowerShell execution policy. If it blocks the unsigned script, stop and contact @BlackBookWallet. Do not change the policy or bypass Windows protections.
- If a company or administrator policy blocks scripts entirely, do not change it; ask @BlackBookWallet to check the receipt for you.

Result: the last line is `RESULT: PASS` or `RESULT: FAIL`. On FAIL, do not open the app and contact @BlackBookWallet.

