[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$OutputPath,
    [Parameter(Mandatory = $true)][string]$AttractionId,
    [Parameter(Mandatory = $true)][ValidateSet('photo1-space','photo2-detail')][string]$Role
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$output = [System.IO.Path]::GetFullPath($OutputPath)
if (Test-Path -LiteralPath $output) { throw 'Refusing to overwrite a mock image.' }
[System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($output)) | Out-Null
$bitmap = [System.Drawing.Bitmap]::new(1536,1024,[System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$background = if ($Role -eq 'photo1-space') { [System.Drawing.Color]::FromArgb(220,232,218) } else { [System.Drawing.Color]::FromArgb(231,220,204) }
$ink = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(48,58,47))
$accent = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(102,133,96))
$font = [System.Drawing.Font]::new('Segoe UI',48,[System.Drawing.FontStyle]::Bold)
$smallFont = [System.Drawing.Font]::new('Segoe UI',30,[System.Drawing.FontStyle]::Regular)
try {
    $graphics.Clear($background)
    $graphics.FillRectangle($accent,80,80,1376,560)
    $graphics.FillRectangle($ink,120,720,1296,4)
    $graphics.DrawString('MOCK IMAGE — NOT REAL', $font, [System.Drawing.Brushes]::White, 160, 250)
    $graphics.DrawString("TEST ONLY  |  $AttractionId  |  $Role", $smallFont, [System.Drawing.Brushes]::White, 160, 350)
    $graphics.DrawString('Synthetic placeholder. Never publish as a travel photo.', $smallFont, $ink, 100, 780)
    $bitmap.Save($output,[System.Drawing.Imaging.ImageFormat]::Png)
} finally {
    $smallFont.Dispose(); $font.Dispose(); $accent.Dispose(); $ink.Dispose(); $graphics.Dispose(); $bitmap.Dispose()
}
