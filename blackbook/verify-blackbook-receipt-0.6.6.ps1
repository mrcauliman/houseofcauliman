# BLΛCKBOOK receipt check - plain Windows PowerShell 5.1, no installs, no downloads, read-only.
# Checks BLACKBOOK-RECEIPT.json inside a personalized BLACKBOOK-Windows.zip:
#   1. the receipt signature (Ed25519) against the official bb-2026-12 public key,
#   2. that the public key fingerprint is ea30110e...08d8,
#   3. that the ZIP with the receipt removed is byte-for-byte the official release ZIP (2af4a6a8...d046).
# Usage (in the folder that holds BLACKBOOK-Windows.zip):
#   powershell -NoProfile -File .\Verify-BLACKBOOK-Receipt.ps1 -ZipPath .\BLACKBOOK-Windows.zip
# If Windows says running scripts is disabled, use the pasted commands in the fingerprint verification
# document instead; do not change the execution policy.
param(
  [Parameter(Mandatory=$true)][string]$ZipPath,
  [string]$PublicKeyBase64 = '4oiPOfrjd/eUiJeDNUi5M3tPXrcAVYYSyTrcqeNMifg=',
  [string]$ExpectedKeyFingerprint = 'ea30110e86de165d0685dc3fae4b45060400301196ed02c29a241eda66c808d8',
  [string]$ExpectedKeyId = 'bb-2026-12',
  [string]$ExpectedReleaseSha256 = '2af4a6a8c7070e4232e0958abf9259a1d8bd8dbc2e19eb842a87e40c8593d046',
  [string]$ExpectedVersion = '0.6.6'
)
$ErrorActionPreference = 'Stop'
$fails = New-Object System.Collections.ArrayList
function Fail([string]$m) { [void]$fails.Add($m); Write-Output ("FAIL  " + $m) }
function Ok([string]$m) { Write-Output ("OK    " + $m) }

$script:K512 = [uint64[]]@(
[uint64]::Parse('428a2f98d728ae22','AllowHexSpecifier'),[uint64]::Parse('7137449123ef65cd','AllowHexSpecifier'),[uint64]::Parse('b5c0fbcfec4d3b2f','AllowHexSpecifier'),[uint64]::Parse('e9b5dba58189dbbc','AllowHexSpecifier'),[uint64]::Parse('3956c25bf348b538','AllowHexSpecifier'),[uint64]::Parse('59f111f1b605d019','AllowHexSpecifier'),[uint64]::Parse('923f82a4af194f9b','AllowHexSpecifier'),[uint64]::Parse('ab1c5ed5da6d8118','AllowHexSpecifier'),
[uint64]::Parse('d807aa98a3030242','AllowHexSpecifier'),[uint64]::Parse('12835b0145706fbe','AllowHexSpecifier'),[uint64]::Parse('243185be4ee4b28c','AllowHexSpecifier'),[uint64]::Parse('550c7dc3d5ffb4e2','AllowHexSpecifier'),[uint64]::Parse('72be5d74f27b896f','AllowHexSpecifier'),[uint64]::Parse('80deb1fe3b1696b1','AllowHexSpecifier'),[uint64]::Parse('9bdc06a725c71235','AllowHexSpecifier'),[uint64]::Parse('c19bf174cf692694','AllowHexSpecifier'),
[uint64]::Parse('e49b69c19ef14ad2','AllowHexSpecifier'),[uint64]::Parse('efbe4786384f25e3','AllowHexSpecifier'),[uint64]::Parse('0fc19dc68b8cd5b5','AllowHexSpecifier'),[uint64]::Parse('240ca1cc77ac9c65','AllowHexSpecifier'),[uint64]::Parse('2de92c6f592b0275','AllowHexSpecifier'),[uint64]::Parse('4a7484aa6ea6e483','AllowHexSpecifier'),[uint64]::Parse('5cb0a9dcbd41fbd4','AllowHexSpecifier'),[uint64]::Parse('76f988da831153b5','AllowHexSpecifier'),
[uint64]::Parse('983e5152ee66dfab','AllowHexSpecifier'),[uint64]::Parse('a831c66d2db43210','AllowHexSpecifier'),[uint64]::Parse('b00327c898fb213f','AllowHexSpecifier'),[uint64]::Parse('bf597fc7beef0ee4','AllowHexSpecifier'),[uint64]::Parse('c6e00bf33da88fc2','AllowHexSpecifier'),[uint64]::Parse('d5a79147930aa725','AllowHexSpecifier'),[uint64]::Parse('06ca6351e003826f','AllowHexSpecifier'),[uint64]::Parse('142929670a0e6e70','AllowHexSpecifier'),
[uint64]::Parse('27b70a8546d22ffc','AllowHexSpecifier'),[uint64]::Parse('2e1b21385c26c926','AllowHexSpecifier'),[uint64]::Parse('4d2c6dfc5ac42aed','AllowHexSpecifier'),[uint64]::Parse('53380d139d95b3df','AllowHexSpecifier'),[uint64]::Parse('650a73548baf63de','AllowHexSpecifier'),[uint64]::Parse('766a0abb3c77b2a8','AllowHexSpecifier'),[uint64]::Parse('81c2c92e47edaee6','AllowHexSpecifier'),[uint64]::Parse('92722c851482353b','AllowHexSpecifier'),
[uint64]::Parse('a2bfe8a14cf10364','AllowHexSpecifier'),[uint64]::Parse('a81a664bbc423001','AllowHexSpecifier'),[uint64]::Parse('c24b8b70d0f89791','AllowHexSpecifier'),[uint64]::Parse('c76c51a30654be30','AllowHexSpecifier'),[uint64]::Parse('d192e819d6ef5218','AllowHexSpecifier'),[uint64]::Parse('d69906245565a910','AllowHexSpecifier'),[uint64]::Parse('f40e35855771202a','AllowHexSpecifier'),[uint64]::Parse('106aa07032bbd1b8','AllowHexSpecifier'),
[uint64]::Parse('19a4c116b8d2d0c8','AllowHexSpecifier'),[uint64]::Parse('1e376c085141ab53','AllowHexSpecifier'),[uint64]::Parse('2748774cdf8eeb99','AllowHexSpecifier'),[uint64]::Parse('34b0bcb5e19b48a8','AllowHexSpecifier'),[uint64]::Parse('391c0cb3c5c95a63','AllowHexSpecifier'),[uint64]::Parse('4ed8aa4ae3418acb','AllowHexSpecifier'),[uint64]::Parse('5b9cca4f7763e373','AllowHexSpecifier'),[uint64]::Parse('682e6ff3d6b2b8a3','AllowHexSpecifier'),
[uint64]::Parse('748f82ee5defb2fc','AllowHexSpecifier'),[uint64]::Parse('78a5636f43172f60','AllowHexSpecifier'),[uint64]::Parse('84c87814a1f0ab72','AllowHexSpecifier'),[uint64]::Parse('8cc702081a6439ec','AllowHexSpecifier'),[uint64]::Parse('90befffa23631e28','AllowHexSpecifier'),[uint64]::Parse('a4506cebde82bde9','AllowHexSpecifier'),[uint64]::Parse('bef9a3f7b2c67915','AllowHexSpecifier'),[uint64]::Parse('c67178f2e372532b','AllowHexSpecifier'),
[uint64]::Parse('ca273eceea26619c','AllowHexSpecifier'),[uint64]::Parse('d186b8c721c0c207','AllowHexSpecifier'),[uint64]::Parse('eada7dd6cde0eb1e','AllowHexSpecifier'),[uint64]::Parse('f57d4f7fee6ed178','AllowHexSpecifier'),[uint64]::Parse('06f067aa72176fba','AllowHexSpecifier'),[uint64]::Parse('0a637dc5a2c898a6','AllowHexSpecifier'),[uint64]::Parse('113f9804bef90dae','AllowHexSpecifier'),[uint64]::Parse('1b710b35131c471b','AllowHexSpecifier'),
[uint64]::Parse('28db77f523047d84','AllowHexSpecifier'),[uint64]::Parse('32caab7b40c72493','AllowHexSpecifier'),[uint64]::Parse('3c9ebe0a15c9bebc','AllowHexSpecifier'),[uint64]::Parse('431d67c49c100d4c','AllowHexSpecifier'),[uint64]::Parse('4cc5d4becb3e42b6','AllowHexSpecifier'),[uint64]::Parse('597f299cfc657e2a','AllowHexSpecifier'),[uint64]::Parse('5fcb6fab3ad6faec','AllowHexSpecifier'),[uint64]::Parse('6c44198c4a475817','AllowHexSpecifier'))
function Sha512([byte[]]$msg) { $s = [System.Security.Cryptography.SHA512]::Create(); try { return ,$s.ComputeHash($msg) } finally { $s.Dispose() } }
function LE([byte[]]$b) { $x = New-Object byte[] ($b.Length + 1); [Array]::Copy($b, $x, $b.Length); return [System.Numerics.BigInteger]::new($x) }
function ModP([System.Numerics.BigInteger]$x) { $r = $x % $script:P; if ($r.Sign -lt 0) { $r = $r + $script:P }; return $r }
function Pt($x, $y, $z, $t) { return [pscustomobject]@{ X = $x; Y = $y; Z = $z; T = $t } }
function EdAdd($p1, $p2) {
  $A = ModP (($p1.Y - $p1.X) * ($p2.Y - $p2.X))
  $B = ModP (($p1.Y + $p1.X) * ($p2.Y + $p2.X))
  $C = ModP (2 * $p1.T * $p2.T * $script:D)
  $DD = ModP (2 * $p1.Z * $p2.Z)
  $E = $B - $A; $F = $DD - $C; $G = $DD + $C; $H = $B + $A
  return (Pt (ModP ($E * $F)) (ModP ($G * $H)) (ModP ($F * $G)) (ModP ($E * $H)))
}
function EdMul([System.Numerics.BigInteger]$s, $p) {
  $q = Pt ([System.Numerics.BigInteger]::Zero) ([System.Numerics.BigInteger]::One) ([System.Numerics.BigInteger]::One) ([System.Numerics.BigInteger]::Zero)
  while ($s -gt 0) {
    if (-not $s.IsEven) { $q = EdAdd $q $p }
    $p = EdAdd $p $p
    $s = $s -shr 1
  }
  return $q
}
function RecoverX([System.Numerics.BigInteger]$y, [int]$sign) {
  if ($y -ge $script:P) { return $null }
  $y2 = ModP ($y * $y)
  $xx = ModP (($y2 - 1) * [System.Numerics.BigInteger]::ModPow((ModP ($script:D * $y2 + 1)), ($script:P - 2), $script:P))
  if ($xx -eq 0) { if ($sign -ne 0) { return $null } else { return [System.Numerics.BigInteger]::Zero } }
  $x = [System.Numerics.BigInteger]::ModPow($xx, (($script:P + 3) / 8), $script:P)
  if ((ModP ($x*$x - $xx)) -ne 0) { $x = ModP ($x * $script:I) }
  if ((ModP ($x*$x - $xx)) -ne 0) { return $null }
  if ([int]($x % 2) -ne $sign) { $x = $script:P - $x }
  return $x
}
function EdDecompress([byte[]]$b) {
  $bb = [byte[]]$b.Clone()
  $sign = [int](($bb[31] -shr 7) -band 1)
  $bb[31] = $bb[31] -band 0x7f
  $y = LE $bb
  $x = RecoverX $y $sign
  if ($null -eq $x) { return $null }
  return (Pt $x $y ([System.Numerics.BigInteger]::One) (ModP ($x * $y)))
}
function EdCompress($p) {
  $zi = [System.Numerics.BigInteger]::ModPow($p.Z, ($script:P - 2), $script:P)
  $x = ModP ($p.X * $zi); $y = ModP ($p.Y * $zi)
  $yb = $y.ToByteArray()
  $out = New-Object byte[] 32
  for ($i = 0; $i -lt [math]::Min(32, $yb.Length); $i++) { $out[$i] = $yb[$i] }
  if (-not $x.IsEven) { $out[31] = $out[31] -bor 0x80 }
  return ,$out
}
function EdVerify([byte[]]$pub, [byte[]]$msg, [byte[]]$sig) {
  if ($pub.Length -ne 32 -or $sig.Length -ne 64) { return $false }
  $script:P = [System.Numerics.BigInteger]::Pow(2, 255) - 19
  $script:L = [System.Numerics.BigInteger]::Pow(2, 252) + [System.Numerics.BigInteger]::Parse('27742317777372353535851937790883648493')
  $script:D = ModP (-121665 * [System.Numerics.BigInteger]::ModPow([System.Numerics.BigInteger]121666, ($script:P - 2), $script:P))
  $script:I = [System.Numerics.BigInteger]::ModPow([System.Numerics.BigInteger]2, (($script:P - 1) / 4), $script:P)
  $A = EdDecompress $pub
  if ($null -eq $A) { return $false }
  $Rb = New-Object byte[] 32; [Array]::Copy($sig, 0, $Rb, 0, 32)
  $R = EdDecompress $Rb
  if ($null -eq $R) { return $false }
  $Sb = New-Object byte[] 32; [Array]::Copy($sig, 32, $Sb, 0, 32)
  $S = LE $Sb
  if ($S -ge $script:L) { return $false }
  $bx = [System.Numerics.BigInteger]::Parse('15112221349535400772501151409588531511454012693041857206046113283949847762202')
  $by = [System.Numerics.BigInteger]::Parse('46316835694926478169428394003475163141307993866256225615783033603165251855960')
  $B = Pt $bx $by ([System.Numerics.BigInteger]::One) (ModP ($bx * $by))
  $hm = New-Object byte[] (64 + $msg.Length)
  [Array]::Copy($Rb, 0, $hm, 0, 32); [Array]::Copy($pub, 0, $hm, 32, 32); [Array]::Copy($msg, 0, $hm, 64, $msg.Length)
  $k = (LE (Sha512 $hm)) % $script:L
    $lhs = EdMul $S $B
  $rhs = EdAdd $R (EdMul $k $A)   # check [S]B = R + [k]A
  $l = EdCompress $lhs; $r = EdCompress $rhs
  for ($i = 0; $i -lt 32; $i++) { if ($l[$i] -ne $r[$i]) { return $false } }
  return $true
}
function U16([byte[]]$b, [int]$o) { return [int]$b[$o] + 256 * [int]$b[$o+1] }
function U32([byte[]]$b, [int]$o) { return [uint32]$b[$o] + 256*[uint32]$b[$o+1] + 65536*[uint32]$b[$o+2] + 16777216*[uint32]$b[$o+3] }
function Sha256Hex([byte[]]$b) { $s = [System.Security.Cryptography.SHA256]::Create(); try { return (($s.ComputeHash($b) | ForEach-Object { $_.ToString('x2') }) -join '') } finally { $s.Dispose() } }
function Crc32([byte[]]$b) {
  if ($null -eq $script:CrcTable) {
    $script:CrcTable = New-Object 'uint32[]' 256
    for ($n = 0; $n -lt 256; $n++) { [uint32]$c = $n; for ($k = 0; $k -lt 8; $k++) { if ($c -band 1) { $c = [uint32](0xedb88320 -bxor ($c -shr 1)) } else { $c = [uint32]($c -shr 1) } }; $script:CrcTable[$n] = $c }
  }
  [uint32]$c = [uint32]::MaxValue
  foreach ($x in $b) { $c = [uint32]($script:CrcTable[[int](($c -bxor $x) -band 0xff)] -bxor ($c -shr 8)) }
  return [uint32]($c -bxor [uint32]::MaxValue)
}

Write-Output "BLΛCKBOOK receipt check"
$zipFull = (Resolve-Path -LiteralPath $ZipPath).ProviderPath
$zip = [IO.File]::ReadAllBytes($zipFull)
Write-Output ("ZIP file: " + $zipFull)
Write-Output ("ZIP bytes: " + $zip.Length + "   ZIP SHA-256: " + (Sha256Hex $zip))
if ((Sha256Hex $zip) -eq $ExpectedReleaseSha256) { Write-Output "NOTE  This ZIP's own fingerprint equals the standard release ZIP, so it is a standard ZIP with no receipt." }

$pub = [Convert]::FromBase64String($PublicKeyBase64)
$spkiPrefix = [byte[]](0x30,0x2a,0x30,0x05,0x06,0x03,0x2b,0x65,0x70,0x03,0x21,0x00)
$spki = New-Object byte[] 44; [Array]::Copy($spkiPrefix, 0, $spki, 0, 12); [Array]::Copy($pub, 0, $spki, 12, 32)
$fp = Sha256Hex $spki
if ($fp -eq $ExpectedKeyFingerprint.ToLower()) { Ok ("public key fingerprint " + $fp) } else { Fail ("public key fingerprint " + $fp + " is not " + $ExpectedKeyFingerprint) }

$n = $zip.Length; $e = -1
for ($i = $n - 22; $i -ge [math]::Max(0, $n - 22 - 65535); $i--) { if ((U32 $zip $i) -eq 0x06054b50 -and ($i + 22 + (U16 $zip ($i+20))) -eq $n) { $e = $i; break } }
$receipt = $null; $base = $null
if ($e -lt 0) { Fail "not a ZIP file" } else {
  $count = U16 $zip ($e+10); $cdSize = [int64](U32 $zip ($e+12)); $cdOff = [int](U32 $zip ($e+16))
  if ((U16 $zip ($e+4)) -ne 0 -or (U16 $zip ($e+8)) -ne $count) { Fail "multi-disk ZIP refused" }
  elseif ($count -eq 65535) { Fail "ZIP64 refused" }
  elseif ($cdOff + $cdSize -ne $e) { Fail "unexpected data between central directory and end record" }
  else {
    $entries = @(); $p = $cdOff; $bad = $false
    for ($k = 0; $k -lt $count; $k++) {
      if ($p + 46 -gt $e -or (U32 $zip $p) -ne 0x02014b50) { $bad = $true; break }
      $nl = U16 $zip ($p+28); $xl = U16 $zip ($p+30); $cl = U16 $zip ($p+32)
      $entries += [pscustomobject]@{ Name=[Text.Encoding]::UTF8.GetString($zip, $p+46, $nl); CdStart=$p; CdEnd=$p+46+$nl+$xl+$cl; Local=[int](U32 $zip ($p+42)); CSize=[int](U32 $zip ($p+20)); Crc=(U32 $zip ($p+16)); Method=(U16 $zip ($p+10)) }
      $p = $p + 46 + $nl + $xl + $cl
    }
    if ($bad -or $p -ne $e) { Fail "corrupt ZIP directory" }
    else {
      $names = @($entries | ForEach-Object { $_.Name })
      Write-Output ("Files in ZIP: " + $entries.Count)
      $last = $entries[$entries.Count - 1]
      if ($last.Name -ne 'BLACKBOOK-RECEIPT.json') { Fail "no BLACKBOOK-RECEIPT.json as the last file in the ZIP (not a personalized download, or the ZIP was repacked)" }
      elseif (@($entries | Where-Object { $_.Name -eq 'BLACKBOOK-RECEIPT.json' }).Count -ne 1) { Fail "more than one BLACKBOOK-RECEIPT.json" }
      elseif ($last.Method -ne 0) { Fail "receipt entry is not stored uncompressed" }
      else {
        $lo = $last.Local
        if ((U32 $zip $lo) -ne 0x04034b50) { Fail "corrupt receipt entry" } else {
          $start = $lo + 30 + (U16 $zip ($lo+26)) + (U16 $zip ($lo+28))
          if ($start + $last.CSize -ne $cdOff) { Fail "receipt entry is not directly before the central directory" } else {
            $receipt = New-Object byte[] $last.CSize; [Array]::Copy($zip, $start, $receipt, 0, $last.CSize)
            if ((Crc32 $receipt) -ne $last.Crc) { Fail "receipt entry CRC mismatch" }
            $cdLen = $last.CdEnd - $last.CdStart
            $ms = New-Object IO.MemoryStream
            $ms.Write($zip, 0, $lo)
            $ms.Write($zip, $cdOff, $last.CdStart - $cdOff)
            $eo = New-Object byte[] ($n - $e); [Array]::Copy($zip, $e, $eo, 0, $n - $e)
            $c2 = $count - 1; $eo[8] = [byte]($c2 -band 0xff); $eo[9] = [byte](($c2 -shr 8) -band 0xff); $eo[10] = $eo[8]; $eo[11] = $eo[9]
            $s2 = [uint32]($cdSize - $cdLen); for ($j=0; $j -lt 4; $j++) { $eo[12+$j] = [byte](($s2 -shr (8*$j)) -band 0xff) }
            for ($j=0; $j -lt 4; $j++) { $eo[16+$j] = [byte](([uint32]$lo -shr (8*$j)) -band 0xff) }
            $ms.Write($eo, 0, $eo.Length)
            $base = $ms.ToArray(); $ms.Dispose()
            Ok "BLACKBOOK-RECEIPT.json found and removed to rebuild the original release ZIP"
          }
        }
      }
      $expectedNames = @('BLACKBOOK.exe','CHANGES.txt','LICENSE-EULA.txt','LICENSES/LicenseRef-HouseOfCauliman-Proprietary.txt','NOTICE.txt','READ ME FIRST.txt','SHA256SUMS','START-HERE.txt','THIRD-PARTY-NOTICES.txt','WebView2Loader.dll','BLACKBOOK-RECEIPT.json')
      $extra = @($names | Where-Object { $expectedNames -notcontains $_ })
      $missing = @($expectedNames | Where-Object { $names -notcontains $_ })
      if ($extra.Count -eq 0 -and $missing.Count -eq 0) { Ok "ZIP contains exactly the 10 release files plus BLACKBOOK-RECEIPT.json" } else { Fail ("unexpected files: [" + ($extra -join ', ') + "] missing files: [" + ($missing -join ', ') + "]") }
    }
  }
}

if ($null -ne $base) {
  $bh = Sha256Hex $base
  Write-Output ("Rebuilt release ZIP SHA-256: " + $bh)
  if ($bh -eq $ExpectedReleaseSha256) { Ok "rebuilt release ZIP is the official release ZIP" } else { Fail "rebuilt release ZIP is NOT the official release ZIP" }
}

if ($null -ne $receipt) {
  $txt = (New-Object Text.UTF8Encoding($false, $true)).GetString($receipt)
  $obj = $null
  try {
    if ($PSVersionTable.PSVersion.Major -ge 6) { $obj = $txt | ConvertFrom-Json -DateKind String } else { $obj = $txt | ConvertFrom-Json }
    # Windows PowerShell 5.1 turns ISO dates into DateTime; read issuedAt from the raw text instead.
    if ($null -ne $obj -and $obj.issuedAt -isnot [string]) { $m = [regex]::Match($txt, '"issuedAt"\s*:\s*"([^"\\]*)"'); if ($m.Success) { $obj.issuedAt = $m.Groups[1].Value } }
  } catch { Fail "receipt is not valid JSON" }
  if ($null -ne $obj) {
    $fields = @('format','product','licenseId','version','releaseSha256','issuedAt','keyId','notice')
    $order = @($obj.PSObject.Properties | ForEach-Object { $_.Name })
    $want = $fields + @('signature')
    if (($order -join ',') -ne ($want -join ',')) { Fail ("receipt has unexpected fields or order: " + ($order -join ',')) }
    else {
      $notice = "Official BL" + [char]0x039B + "CKBOOK download receipt. BL" + [char]0x039B + "CKBOOK does not read this file and never goes online to check it."
      $valid = $true
      if ($obj.format -cne 'blackbook-receipt-v1') { $valid = $false; Fail "receipt format" }
      if ($obj.product -cne 'BLACKBOOK') { $valid = $false; Fail "receipt product" }
      if ($obj.licenseId -cnotmatch '^BBL-[0-9A-HJKMNP-TV-Z]{26}$') { $valid = $false; Fail "receipt licenseId format" }
      if ($obj.version -cnotmatch '^[A-Za-z0-9._-]{1,64}$') { $valid = $false; Fail "receipt version format" }
      if ($obj.releaseSha256 -cnotmatch '^[a-f0-9]{64}$') { $valid = $false; Fail "receipt releaseSha256 format" }
      if ($obj.issuedAt -cnotmatch '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$') { $valid = $false; Fail "receipt issuedAt format" }
      if ($obj.keyId -cnotmatch '^[A-Za-z0-9._-]{1,64}$') { $valid = $false; Fail "receipt keyId format" }
      if ($obj.notice -cne $notice) { $valid = $false; Fail "receipt notice text" }
      $sigProps = @($obj.signature.PSObject.Properties | ForEach-Object { $_.Name })
      if (($sigProps -join ',') -ne 'alg,value' -or $obj.signature.alg -cne 'Ed25519' -or $obj.signature.value -cnotmatch '^[A-Za-z0-9+/]{86}==$') { $valid = $false; Fail "receipt signature envelope" }
      Write-Output ("Receipt: licenseId=" + $obj.licenseId + " version=" + $obj.version + " keyId=" + $obj.keyId + " issuedAt=" + $obj.issuedAt)
      if ($obj.keyId -cne $ExpectedKeyId) { Fail ("receipt keyId " + $obj.keyId + " is not " + $ExpectedKeyId) } else { Ok ("receipt keyId " + $obj.keyId) }
      if ($obj.version -cne $ExpectedVersion) { Fail ("receipt version " + $obj.version + " is not " + $ExpectedVersion) } else { Ok ("receipt version " + $obj.version) }
      if ($null -ne $base) { if ($obj.releaseSha256 -ceq (Sha256Hex $base)) { Ok "receipt names this release ZIP" } else { Fail "receipt names a different release ZIP" } }
      if ($valid) {
        $pairs = foreach ($f in $fields) { '["' + $f + '","' + [string]$obj.$f + '"]' }
        $canon = "BLACKBOOK-RECEIPT-v1" + [char]10 + "[" + ($pairs -join ',') + "]"
        $msg = (New-Object Text.UTF8Encoding($false)).GetBytes($canon)
        $sig = [Convert]::FromBase64String($obj.signature.value)
        if (EdVerify $pub $msg $sig) { Ok "receipt signature is valid for the official public key" } else { Fail "receipt signature is NOT valid" }
      }
    }
  }
}

Write-Output ""
if ($fails.Count -eq 0) { Write-Output "RESULT: PASS - the receipt is genuine and the release files are the official ones."; exit 0 }
else { Write-Output ("RESULT: FAIL - " + $fails.Count + " problem(s). Do not open the app. Contact @BlackBookWallet."); exit 1 }
