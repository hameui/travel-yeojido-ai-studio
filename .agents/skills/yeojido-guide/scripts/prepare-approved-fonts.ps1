[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$fontRoot = Join-Path $env:RUNNER_TEMP 'travel-yeojido-approved-fonts'
New-Item -ItemType Directory -Force -Path $fontRoot | Out-Null

$files = @(
    @{
        Name = 'GowunBatang-Bold.ttf'
        Uri = 'https://raw.githubusercontent.com/yangheeryu/Gowun-Batang/master/fonts/ttf/GowunBatang-Bold.ttf'
        Sha256 = 'DBFCAA646E5831E7478524924F02906F550285A5050699B4E38C9950B3EC4B94'
    },
    @{
        Name = 'Pretendard-Regular.otf'
        Uri = 'https://raw.githubusercontent.com/orioncactus/pretendard/main/packages/pretendard/dist/public/static/Pretendard-Regular.otf'
        Sha256 = '3FFBACDE6AB8411F1D2DB54BB9B1F0B3EE2A738932033722CF0388C06AED1C93'
    },
    @{
        Name = 'OFL-Gowun-Batang.txt'
        Uri = 'https://raw.githubusercontent.com/yangheeryu/Gowun-Batang/master/OFL.txt'
        Sha256 = $null
    },
    @{
        Name = 'LICENSE-Pretendard.txt'
        Uri = 'https://raw.githubusercontent.com/orioncactus/pretendard/main/LICENSE'
        Sha256 = $null
    }
)

foreach ($file in $files) {
    $destination = Join-Path $fontRoot $file.Name
    Invoke-WebRequest -Uri $file.Uri -OutFile $destination
    if ($file.Sha256) {
        $actual = (Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash
        if ($actual -ne $file.Sha256) { throw "Approved font checksum mismatch: $($file.Name)" }
    }
}

$env:YEOJIDO_FONT_DIR = $fontRoot
if ($env:GITHUB_ENV) { Add-Content -LiteralPath $env:GITHUB_ENV -Value "YEOJIDO_FONT_DIR=$fontRoot" -Encoding utf8 }
Write-Output 'APPROVED_OFL_FONTS_READY: Gowun Batang Bold and Pretendard Regular verified; no system font installation was performed.'
