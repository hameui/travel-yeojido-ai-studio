[CmdletBinding()]
param([Parameter(Mandatory)][string]$Path)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $Path).Path
Add-Type -AssemblyName System.IO.Compression.FileSystem
$blockedName = '(?i)(^|[\\/])\.env($|\.)|\.(pem|key|p12|pfx|keystore|jks)$'
$secretPattern = 'sk-(?:proj-)?[A-Za-z0-9_-]{20,}|Bearer\s+[A-Za-z0-9._~+/-]{20,}'
$textExtensions = @('.txt', '.json', '.jsonl', '.log', '.md', '.yaml', '.yml', '.xml', '.csv', '.ps1', '.mjs', '.js', '.env')

foreach ($file in Get-ChildItem -LiteralPath $root -File -Recurse) {
    if ($file.FullName -match $blockedName) { throw "Artifact includes a blocked secret-like file name: $($file.Name)" }
    if ($textExtensions -contains $file.Extension.ToLowerInvariant()) {
        $text = [IO.File]::ReadAllText($file.FullName)
        if ($text -match $secretPattern) { throw "Artifact text scan found a credential-shaped value in $($file.Name)." }
    }
    if ($file.Extension -ieq '.zip') {
        $archive = [IO.Compression.ZipFile]::OpenRead($file.FullName)
        try {
            foreach ($entry in $archive.Entries) {
                if ($entry.FullName -match $blockedName) { throw "ZIP includes a blocked secret-like file name: $($entry.Name)" }
                $extension = [IO.Path]::GetExtension($entry.FullName).ToLowerInvariant()
                if ($textExtensions -contains $extension) {
                    $reader = [IO.StreamReader]::new($entry.Open())
                    try { $text = $reader.ReadToEnd() } finally { $reader.Dispose() }
                    if ($text -match $secretPattern) { throw "ZIP text scan found a credential-shaped value in $($entry.Name)." }
                }
            }
        } finally { $archive.Dispose() }
    }
}
Write-Output 'ARTIFACT_SECRET_SCAN_PASS'
