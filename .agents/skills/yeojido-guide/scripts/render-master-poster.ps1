[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$DataFile,
    [Parameter(Mandatory = $true)][string]$Photo1Path,
    [Parameter(Mandatory = $true)][string]$Photo2Path,
    [Parameter(Mandatory = $true)][string]$OutputPath,
    [int]$BodyFontSize = 0,
    [int]$PosterHeight = 0,
    [string]$TemplateConfig = (Join-Path $PSScriptRoot '..\assets\master-template.json')
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

function Get-Color([string]$Hex) { [System.Drawing.ColorTranslator]::FromHtml($Hex) }
function Open-Png([string]$Path, [string]$Label) {
    $full = [System.IO.Path]::GetFullPath($Path)
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) { throw "$Label 파일을 찾을 수 없습니다: $full" }
    $img = [System.Drawing.Image]::FromFile($full)
    if ($img.RawFormat.Guid -ne [System.Drawing.Imaging.ImageFormat]::Png.Guid) { $img.Dispose(); throw "$Label은 PNG여야 합니다: $full" }
    return $img
}
function Measure-Width($Graphics, [string]$Text, $Font) {
    if (-not $Text) { return 0.0 }
    $Graphics.MeasureString($Text, $Font, [int]::MaxValue, [System.Drawing.StringFormat]::GenericTypographic).Width
}
function Wrap-Paragraph($Graphics, [string]$Paragraph, $Font, [single]$Width) {
    $lines = [System.Collections.Generic.List[string]]::new(); $line = ''
    foreach ($word in ($Paragraph -split '\s+')) {
        if (-not $word) { continue }
        $candidate = if ($line) { "$line $word" } else { $word }
        if ((Measure-Width $Graphics $candidate $Font) -le $Width) { $line = $candidate; continue }
        if ($line) { $lines.Add($line); $line = '' }
        if ((Measure-Width $Graphics $word $Font) -le $Width) { $line = $word; continue }
        foreach ($character in $word.ToCharArray()) {
            $candidate = "$line$character"
            if ($line -and (Measure-Width $Graphics $candidate $Font) -gt $Width) { $lines.Add($line); $line = [string]$character }
            else { $line = $candidate }
        }
    }
    if ($line) { $lines.Add($line) }
    return ,$lines.ToArray()
}
function Draw-Corners($Graphics, $Pen, [int]$Width, [int]$Height) {
    $offset = 18; $length = 34
    foreach ($corner in @(@(0,0), @(1,0), @(0,1), @(1,1))) {
        $sx = if ($corner[0] -eq 0) { 1 } else { -1 }; $sy = if ($corner[1] -eq 0) { 1 } else { -1 }
        $x = if ($sx -eq 1) { 0 } else { $Width }; $y = if ($sy -eq 1) { 0 } else { $Height }
        $Graphics.DrawLine($Pen, $x+$sx*$offset, $y+$sy*$offset, $x+$sx*($offset+$length), $y+$sy*$offset)
        $Graphics.DrawLine($Pen, $x+$sx*$offset, $y+$sy*$offset, $x+$sx*$offset, $y+$sy*($offset+$length))
        $Graphics.DrawLine($Pen, $x+$sx*($offset+8), $y+$sy*($offset+8), $x+$sx*($offset+25), $y+$sy*($offset+8))
        $Graphics.DrawLine($Pen, $x+$sx*($offset+8), $y+$sy*($offset+8), $x+$sx*($offset+8), $y+$sy*($offset+25))
    }
}

$data = Get-Content -LiteralPath $DataFile -Raw -Encoding UTF8 | ConvertFrom-Json
$config = Get-Content -LiteralPath $TemplateConfig -Raw -Encoding UTF8 | ConvertFrom-Json
$fontDir = $env:YEOJIDO_FONT_DIR
if (-not $fontDir -or -not (Test-Path -LiteralPath $fontDir -PathType Container)) { throw '승인된 임시 글꼴 폴더 YEOJIDO_FONT_DIR가 준비되지 않았습니다.' }
$privateFonts = [System.Drawing.Text.PrivateFontCollection]::new()
$privateFontFamilies = @{}
foreach ($fontName in @([string]$config.fontFiles.title, [string]$config.fontFiles.body)) {
    $fontPath = Join-Path $fontDir $fontName
    if (-not (Test-Path -LiteralPath $fontPath -PathType Leaf)) { $privateFonts.Dispose(); throw "필수 글꼴 파일이 없습니다: $fontName" }
    $privateFonts.AddFontFile($fontPath)
}
foreach ($family in $privateFonts.Families) { $privateFontFamilies[$family.Name] = $family }
if (-not $privateFontFamilies.ContainsKey([string]$config.fonts.title) -or -not $privateFontFamilies.ContainsKey([string]$config.fonts.body)) {
    $privateFonts.Dispose(); throw '임시 글꼴의 내부 가족명이 승인된 설정과 일치하지 않습니다. 다른 글꼴로 대체하지 않습니다.'
}
function New-PosterFont([string]$Name, [single]$Size, [System.Drawing.FontStyle]$Style) {
    if ($script:privateFontFamilies.ContainsKey($Name)) { return [System.Drawing.Font]::new($script:privateFontFamilies[$Name], $Size, $Style) }
    if ($Name -eq 'Georgia' -and @([System.Drawing.FontFamily]::Families | ForEach-Object Name) -contains 'Georgia') { return [System.Drawing.Font]::new($Name, $Size, $Style) }
    throw "승인된 글꼴을 찾지 못했습니다: $Name"
}
foreach ($key in @('number','koreanName','englishName','paragraphs')) { if (-not $data.$key) { throw "입력 데이터에 $key 값이 없습니다." } }
if (@($data.paragraphs).Count -ne 2 -or -not $data.paragraphs[0] -or -not $data.paragraphs[1]) { throw '안내 글은 두 개의 비어 있지 않은 문단이어야 합니다.' }
$characterCount = ([string]$data.paragraphs[0] + [string]$data.paragraphs[1]).Length
if ($characterCount -lt $config.minimumTextCharacters -or $characterCount -gt $config.maximumTextCharacters) { throw "안내 글은 $($config.minimumTextCharacters)~$($config.maximumTextCharacters)자여야 합니다. 현재 $characterCount 자입니다." }
if ($BodyFontSize -eq 0) { $BodyFontSize = [int]$config.fontSizes.body }
if ($BodyFontSize -notin @($config.bodyFontSizeCandidates)) { throw "본문 글씨 크기는 설정된 후보값만 사용할 수 있습니다: $($config.bodyFontSizeCandidates -join ', ')" }

$photo1 = Open-Png $Photo1Path '사진 1'; $photo2 = Open-Png $Photo2Path '사진 2'
$measureBitmap = $null; $measureGraphics = $null; $canvas = $null; $graphics = $null
$resources = [System.Collections.Generic.List[object]]::new()
try {
    $slotWidth = [int]$config.photoSlot.width; $slotHeight = [int]$config.photoSlot.height
    foreach ($photo in @($photo1,$photo2)) {
        if ($photo.Width -ne 1536 -or $photo.Height -ne 1024) { throw "개별 사진은 1536x1024여야 합니다. 현재 $($photo.Width)x$($photo.Height)" }
        if ([Math]::Abs(($photo.Width/[double]$photo.Height) - ($slotWidth/[double]$slotHeight)) -gt 0.001) { throw '사진과 슬롯의 비율이 달라 잘림/왜곡 없는 삽입을 보장할 수 없습니다.' }
    }
    $width = [int]$config.canvas.width; $bodyWidth = [single]($width - 96)
    $bodyStyle = if ([int]$config.fontWeights.body -eq 400) { [System.Drawing.FontStyle]::Regular } elseif ([int]$config.fontWeights.body -eq 700) { [System.Drawing.FontStyle]::Bold } else { throw '본문 굵기 설정이 지원되지 않습니다.' }
    $bodyFont = New-PosterFont $config.fonts.body ([single]$BodyFontSize) $bodyStyle; $resources.Add($bodyFont)
    # Measure with the previous Bold metrics to keep existing line breaks and vertical spacing.
    $measureStyle = [System.Enum]::Parse([System.Drawing.FontStyle], [string]$config.bodyLayoutMeasureStyle)
    $bodyMeasureFont = New-PosterFont $config.fonts.body ([single]$BodyFontSize) $measureStyle; $resources.Add($bodyMeasureFont)
    $measureBitmap = [System.Drawing.Bitmap]::new(2,2); $measureGraphics = [System.Drawing.Graphics]::FromImage($measureBitmap)
    $paragraphLines = [System.Collections.Generic.List[object]]::new()
    foreach ($paragraph in @($data.paragraphs)) { $paragraphLines.Add((Wrap-Paragraph $measureGraphics ([string]$paragraph) $bodyMeasureFont $bodyWidth)) }
    $lineHeight = [single]($BodyFontSize * [double]$config.bodyLineHeight)
    $paragraphGap = [single]($lineHeight * 0.8)
    $bodyHeight = [single](($paragraphLines[0].Count + $paragraphLines[1].Count) * $lineHeight + $paragraphGap)
    $top = [single]178; $between = [single]22; $bottomMargin = [single]32
    $neededHeight = [int][Math]::Ceiling($top + $slotHeight + $between + $bodyHeight + $between + $slotHeight + $bottomMargin)
    if ($PosterHeight -gt 0 -and $PosterHeight -lt $neededHeight) { throw "높이 $PosterHeight px로는 사진 960x640과 본문 $BodyFontSize px를 모두 담을 수 없습니다. 필요한 최소 높이: $neededHeight px." }
    if ($PosterHeight -gt 0) { $height = $PosterHeight }
    else { $height = [Math]::Max([int]$config.canvas.defaultHeight, [int]([Math]::Ceiling($neededHeight / 64.0) * 64)) }
    $measureGraphics.Dispose(); $measureGraphics = $null; $measureBitmap.Dispose(); $measureBitmap = $null

    $outputFull = [System.IO.Path]::GetFullPath($OutputPath)
    if (Test-Path -LiteralPath $outputFull) { throw "기존 파일을 덮어쓰지 않도록 중단했습니다: $outputFull" }
    [System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($outputFull)) | Out-Null
    $canvas = [System.Drawing.Bitmap]::new($width,$height,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($canvas)
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $paper = Get-Color $config.colors.paper; $ink = Get-Color $config.colors.ink; $green = Get-Color $config.colors.titleGreen
    $frame = Get-Color $config.colors.frame; $accent = Get-Color $config.colors.cornerAccent; $divider = Get-Color $config.colors.divider
    $graphics.Clear($paper)
    $borderPen = [System.Drawing.Pen]::new($frame,2); $accentPen = [System.Drawing.Pen]::new($accent,3); $rulePen = [System.Drawing.Pen]::new($divider,4); $bodyPen = [System.Drawing.Pen]::new($divider,12)
    $resources.AddRange(@($borderPen,$accentPen,$rulePen,$bodyPen))
    $graphics.DrawRectangle($borderPen,12,12,$width-24,$height-24); Draw-Corners $graphics $accentPen $width $height
    $headerFont = New-PosterFont $config.fonts.english ([single]$config.fontSizes.header) ([System.Drawing.FontStyle]::Bold)
    $titleFont = New-PosterFont $config.fonts.title ([single]$config.fontSizes.title) ([System.Drawing.FontStyle]::Bold)
    $englishFont = New-PosterFont $config.fonts.english ([single]$config.fontSizes.english) ([System.Drawing.FontStyle]::Bold)
    $resources.AddRange(@($headerFont,$titleFont,$englishFont))
    $inkBrush = [System.Drawing.SolidBrush]::new($ink); $greenBrush = [System.Drawing.SolidBrush]::new($green); $resources.AddRange(@($inkBrush,$greenBrush))
    $header = ('TRAVEL GUIDE {0:D2} / 12' -f [int]$data.number); $size = $graphics.MeasureString($header,$headerFont)
    $graphics.DrawString($header,$headerFont,$inkBrush,[single](($width-$size.Width)/2),28)
    $size = $graphics.MeasureString([string]$data.koreanName,$titleFont)
    $graphics.DrawString([string]$data.koreanName,$titleFont,$greenBrush,[single](($width-$size.Width)/2),[single]$config.fontPositions.titleY)
    $size = $graphics.MeasureString([string]$data.englishName,$englishFont)
    $graphics.DrawString([string]$data.englishName,$englishFont,$inkBrush,[single](($width-$size.Width)/2),[single]$config.fontPositions.englishY)
    $graphics.DrawLine($rulePen,55,164,$width-55,164)

    $slotX = [single](($width-$slotWidth)/2)
    $slot1 = [System.Drawing.RectangleF]::new($slotX,$top,$slotWidth,$slotHeight)
    $textY = [single]($slot1.Bottom+$between)
    $graphics.DrawLine($bodyPen,42,$textY,42,$textY+$bodyHeight)
    $textY += [single]($lineHeight*0.06)
    for ($p=0; $p -lt 2; $p++) {
        foreach ($line in $paragraphLines[$p]) { $graphics.DrawString([string]$line,$bodyFont,$inkBrush,68,$textY); $textY += $lineHeight }
        if ($p -eq 0) { $textY += $paragraphGap }
    }
    $slot2Y = [single]($slot1.Bottom+$between+$bodyHeight+$between)
    $slot2 = [System.Drawing.RectangleF]::new($slotX,$slot2Y,$slotWidth,$slotHeight)
    foreach ($item in @(@{Image=$photo1;Slot=$slot1},@{Image=$photo2;Slot=$slot2})) {
        $path = [System.Drawing.Drawing2D.GraphicsPath]::new(); $radius=28.0; $d=$radius*2; $s=$item.Slot
        $path.AddArc($s.X,$s.Y,$d,$d,180,90); $path.AddArc($s.X+$s.Width-$d,$s.Y,$d,$d,270,90)
        $path.AddArc($s.X+$s.Width-$d,$s.Y+$s.Height-$d,$d,$d,0,90); $path.AddArc($s.X,$s.Y+$s.Height-$d,$d,$d,90,90); $path.CloseFigure()
        $oldClip=$graphics.Clip
        try { $graphics.SetClip($path,[System.Drawing.Drawing2D.CombineMode]::Replace); $graphics.DrawImage($item.Image,$s) }
        finally { $graphics.Clip=$oldClip; $oldClip.Dispose(); $path.Dispose() }
    }
    $canvas.Save($outputFull,[System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output "포스터: $outputFull ($width x $height), 원고 $characterCount 자, 본문 $BodyFontSize px, 사진 각 ${slotWidth}x${slotHeight}px, 문단 줄 수 $($paragraphLines[0].Count)+$($paragraphLines[1].Count)."
    foreach ($previewWidth in @($config.canvas.phonePreviewWidths)) {
        $previewHeight=[int][Math]::Round($height*([double]$previewWidth/$width))
        $previewFull=Join-Path ([System.IO.Path]::GetDirectoryName($outputFull)) ("{0}-{1}px.png" -f [System.IO.Path]::GetFileNameWithoutExtension($outputFull),$previewWidth)
        if (Test-Path -LiteralPath $previewFull) { throw "기존 미리보기를 덮어쓰지 않도록 중단했습니다: $previewFull" }
        $preview=[System.Drawing.Bitmap]::new([int]$previewWidth,$previewHeight); $pg=[System.Drawing.Graphics]::FromImage($preview)
        try { $pg.InterpolationMode=[System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic; $pg.DrawImage($canvas,0,0,$preview.Width,$preview.Height); $preview.Save($previewFull,[System.Drawing.Imaging.ImageFormat]::Png) }
        finally { $pg.Dispose(); $preview.Dispose() }
        Write-Output "스마트폰 미리보기: $previewFull ($previewWidth x $previewHeight)."
    }
    Write-Output "필요 최소 높이: $neededHeight px; 실제 출력 높이: $height px."
} finally {
    if ($measureGraphics) { $measureGraphics.Dispose() }; if ($measureBitmap) { $measureBitmap.Dispose() }
    if ($graphics) { $graphics.Dispose() }; if ($canvas) { $canvas.Dispose() }
    foreach ($resource in $resources) { if ($resource) { $resource.Dispose() } }
    if ($privateFonts) { $privateFonts.Dispose() }
    $photo1.Dispose(); $photo2.Dispose()
}
