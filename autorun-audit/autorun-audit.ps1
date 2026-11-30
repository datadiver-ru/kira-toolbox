<#
.SYNOPSIS
  autorun-audit: what starts together with Windows, and is it signed?

.DESCRIPTION
  Kira's toolbox, https://github.com/datadiver-ru/kira-toolbox (MIT).
  READ-ONLY: the script changes nothing, deletes nothing, sends nothing anywhere.

  Looks at:
    - Run / RunOnce registry keys (current user and all users, 32 and 64 bit)
    - Startup folders
    - Scheduled tasks outside \Microsoft\
    - Services that start automatically and are not from Microsoft
  For every program it checks the digital signature and marks the suspicious ones:
  unsigned, broken signature, file missing, or started from a temp / downloads folder.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\autorun-audit.ps1
.EXAMPLE
  .\autorun-audit.ps1 -OnlySuspicious
.EXAMPLE
  .\autorun-audit.ps1 -Csv report.csv
#>
[CmdletBinding()]
param(
    [switch]$OnlySuspicious,
    [string]$Csv
)

$ErrorActionPreference = 'SilentlyContinue'

function Get-ExePath([string]$command) {
    if ([string]::IsNullOrWhiteSpace($command)) { return $null }
    $c = [Environment]::ExpandEnvironmentVariables($command.Trim())
    if ($c.StartsWith('"')) {
        $end = $c.IndexOf('"', 1)
        if ($end -gt 1) { return $c.Substring(1, $end - 1) }
    }
    # take the longest prefix that is an existing file (paths with spaces, no quotes)
    $parts = $c -split ' '
    for ($i = $parts.Count; $i -ge 1; $i--) {
        $candidate = ($parts[0..($i - 1)] -join ' ')
        if (Test-Path -LiteralPath $candidate -PathType Leaf) { return $candidate }
        if (Test-Path -LiteralPath "$candidate.exe" -PathType Leaf) { return "$candidate.exe" }
    }
    $first = $parts[0]
    $found = Get-Command $first -CommandType Application | Select-Object -First 1
    if ($found) { return $found.Source }
    if ($c -match '^(.+?\.exe)(\s|$)') { return $Matches[1] }  # unreadable folders (e.g. WindowsApps)
    return $first
}

$signCache = @{}
function Get-SignInfo([string]$path) {
    if (-not $path) { return @{ Status = 'no path'; Signer = '' } }
    if ($signCache.ContainsKey($path)) { return $signCache[$path] }
    if ($path -match '[\\/]WindowsApps[\\/]') {
        # Microsoft Store apps live in a folder ordinary users cannot read; Store checks them itself
        $r = @{ Status = 'Valid'; Signer = 'Microsoft Store app' }
    } elseif (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
        $r = @{ Status = 'file missing'; Signer = '' }
    } else {
        $s = Get-AuthenticodeSignature -LiteralPath $path
        $signer = ''
        if ($s.SignerCertificate) {
            $signer = ($s.SignerCertificate.Subject -split ',')[0] -replace '^CN=', '' -replace '"', ''
        }
        $r = @{ Status = "$($s.Status)"; Signer = $signer }
    }
    $signCache[$path] = $r
    return $r
}

$rows = New-Object System.Collections.Generic.List[object]
function Add-Row($where, $name, $command) {
    $path = Get-ExePath $command
    $sig = Get-SignInfo $path
    $why = @()
    switch ($sig.Status) {
        'Valid'        { }
        'NotSigned'    { $why += 'unsigned' }
        'file missing' { $why += 'file missing' }
        'no path'      { $why += 'no path' }
        default        { $why += "signature: $($sig.Status)" }
    }
    if ($path -match '\\(Temp|Downloads|AppData\\Local\\Temp)\\') { $why += 'runs from temp/downloads' }
    if ($path -match '\.(vbs|js|jse|wsf|hta|bat|cmd|ps1)$') { $why += 'script' }
    if ($command -match '(?i)-enc(odedcommand)?\s|frombase64string|downloadstring|iex\s*\(') { $why += 'hidden PowerShell' }
    $rows.Add([pscustomobject]@{
        Flag    = $(if ($why) { '!' } else { '' })
        Where   = $where
        Name    = $name
        Signer  = $sig.Signer
        Why     = ($why -join ', ')
        Command = $command
    })
}

# 1. Run / RunOnce
$runKeys = @(
    'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run',
    'HKCU:\Software\Microsoft\Windows\CurrentVersion\RunOnce',
    'HKLM:\Software\Microsoft\Windows\CurrentVersion\Run',
    'HKLM:\Software\Microsoft\Windows\CurrentVersion\RunOnce',
    'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Run',
    'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\RunOnce'
)
foreach ($k in $runKeys) {
    $item = Get-ItemProperty -Path $k
    if (-not $item) { continue }
    foreach ($p in $item.PSObject.Properties) {
        if ($p.Name -like 'PS*') { continue }
        Add-Row ("Registry " + ($k -replace '^HK(CU|LM):\\Software\\', 'HK$1\') -replace '\\Microsoft\\Windows\\CurrentVersion', '') $p.Name "$($p.Value)"
    }
}

# 2. Startup folders
$startup = @([Environment]::GetFolderPath('Startup'), [Environment]::GetFolderPath('CommonStartup'))
$shell = New-Object -ComObject WScript.Shell
foreach ($dir in $startup) {
    Get-ChildItem -LiteralPath $dir -File | Where-Object { $_.Name -ne 'desktop.ini' } | ForEach-Object {
        $cmd = $_.FullName
        if ($_.Extension -eq '.lnk') {
            $lnk = $shell.CreateShortcut($_.FullName)
            $cmd = ('"{0}" {1}' -f $lnk.TargetPath, $lnk.Arguments).Trim()
        }
        Add-Row 'Startup folder' $_.Name $cmd
    }
}

# 3. Scheduled tasks outside \Microsoft\
Get-ScheduledTask | Where-Object { $_.TaskPath -notlike '\Microsoft\*' -and $_.State -ne 'Disabled' } | ForEach-Object {
    foreach ($a in $_.Actions) {
        if ($a.Execute) { Add-Row 'Scheduled task' ($_.TaskPath + $_.TaskName) (('"{0}" {1}' -f $a.Execute.Trim('"'), $a.Arguments).Trim()) }
    }
}

# 4. Auto-start services that are not from Microsoft
Get-CimInstance Win32_Service | Where-Object { $_.StartMode -eq 'Auto' -and $_.PathName } | ForEach-Object {
    $path = Get-ExePath $_.PathName
    $sig = Get-SignInfo $path
    if ($sig.Signer -notmatch '^Microsoft') { Add-Row 'Service' $_.Name $_.PathName }
}

$result = $rows | Sort-Object @{ Expression = 'Flag'; Descending = $true }, Where, Name
if ($OnlySuspicious) { $result = $result | Where-Object Flag }

$total = $rows.Count
$bad = ($rows | Where-Object Flag).Count
Write-Host ""
Write-Host "Autorun audit: $total entries, $bad need a look (marked !)" -ForegroundColor Cyan
Write-Host "Nothing was changed. '!' is a reason to check, not proof of a virus." -ForegroundColor DarkGray
$result | Format-Table Flag, Where, Name, Signer, Why -AutoSize -Wrap

if ($Csv) {
    $result | Export-Csv -LiteralPath $Csv -NoTypeInformation -Encoding UTF8
    Write-Host "Saved: $Csv"
}
