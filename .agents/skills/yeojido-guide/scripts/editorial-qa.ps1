[CmdletBinding()]
param([Parameter(Mandatory = $true)][string]$Manifest)

$ErrorActionPreference = 'Stop'
$path = (Resolve-Path -LiteralPath $Manifest).Path
$data = Get-Content -LiteralPath $path -Raw | ConvertFrom-Json
if ($data.version -ne 2) { throw 'Editorial QA expects a version 2 sidecar manifest.' }
$places = @($data.places)
if ($places.Count -lt 1 -or $places.Count -gt 12) { throw "Expected 1–12 trial entries; found $($places.Count)." }

$limits = [ordered]@{
    fact_accuracy = 25
    visit_appeal = 25
    photo_text_fit = 20
    image_distinction = 15
    mobile_readability = 10
    design_consistency = 5
}
$requiredChecks = @('facts_verified', 'title_exact', 'word_count', 'two_paragraphs', 'warm_polite_tone', 'spelling', 'angles_distinct', 'place_accuracy', 'mobile_readability', 'design_consistency', 'generated_image_disclosure')
$failures = [System.Collections.Generic.List[string]]::new()
$seen = @{}

foreach ($place in $places) {
    $n = [int]$place.number
    if ($n -lt 1 -or $n -gt 12 -or $seen.ContainsKey($n)) { $failures.Add("Invalid or duplicate number: $n"); continue }
    $seen[$n] = $true
    $label = '{0:D2} {1}' -f $n, $place.name
    if (-not $place.name -or -not $place.english) { $failures.Add("$label : Korean and English names are required.") }
    if ($place.story_type -notin @('A','B','C','D','E','F')) { $failures.Add("$label : choose one v2 story type A–F.") }
    if (@($place.sources).Count -lt 1) { $failures.Add("$label : at least one source with evidence is required.") }
    foreach ($source in @($place.sources)) {
        if (-not $source.url -or -not $source.checked_on -or -not $source.evidence) { $failures.Add("$label : source needs URL, checked_on, and evidence.") }
        elseif ($source.url -notmatch '^https?://') { $failures.Add("$label : invalid source URL: $($source.url)") }
    }

    $body = [string]$place.text
    $charCount = ($body -replace '[\r\n]', '').Length
    if ($charCount -lt 280 -or $charCount -gt 320) { $failures.Add("$label : body has $charCount characters; required 280–320 excluding line breaks.") }
    $paragraphs = @([regex]::Split($body.Trim(), '\r?\n\s*\r?\n') | Where-Object { $_.Trim() })
    if ($paragraphs.Count -ne 2) { $failures.Add("$label : body must contain exactly two paragraphs separated by a blank line.") }
    $sentences = [regex]::Matches($body, '[.!?。！？](?=\s|$)').Count
    if ($sentences -lt 3 -or $sentences -gt 5) { $failures.Add("$label : use 3–5 sentences; detected $sentences.") }
    $endingOrder = @('거예요','주세요','보세요','세요','십시오','습니다','니다','까요','네요','군요','죠','어요','아요','예요','요')
    $endings = [System.Collections.Generic.List[string]]::new()
    foreach ($paragraph in $paragraphs) {
        foreach ($sentence in [regex]::Matches($paragraph, '.+?(?:[!?。！？](?=\s|$)|\.(?=\s|$)|$)', [System.Text.RegularExpressions.RegexOptions]::Singleline)) {
            $terminal = $sentence.Value.Trim() -replace '[.!?。！？]+$', ''
            if (-not $terminal) { continue }
            $ending = $null
            foreach ($candidate in $endingOrder) {
                if ($terminal.EndsWith($candidate, [System.StringComparison]::Ordinal)) { $ending = $candidate; break }
            }
            if (-not $ending) { $failures.Add("$label : each sentence must use warm, natural Korean honorifics; plain/casual endings are not allowed."); break }
            $endings.Add($ending)
        }
    }
    for ($i = 2; $i -lt $endings.Count; $i++) {
        if ($endings[$i] -eq $endings[$i - 1] -and $endings[$i] -eq $endings[$i - 2]) {
            $failures.Add("$label : do not repeat the same sentence ending three times in a row.")
            break
        }
    }

    $orders = @($place.photo_orders)
    if (-not $place.photo_orders.space_discovery -or -not $place.photo_orders.experience_discovery) {
        $failures.Add("$label : separate space_discovery and experience_discovery photo orders are required.")
    } else {
        foreach ($key in @('space_discovery','experience_discovery')) {
            $order = $place.photo_orders.$key
            foreach ($field in @('subject','viewpoint','distance','height','purpose','prompt')) {
                if (-not $order.$field) { $failures.Add("$label : $key is missing $field.") }
            }
        }
        $a = $place.photo_orders.space_discovery
        $b = $place.photo_orders.experience_discovery
        if ($a.viewpoint -eq $b.viewpoint -or $a.purpose -eq $b.purpose) { $failures.Add("$label : photo purposes and viewpoints must differ.") }
    }
    if (@($place.images).Count -ne 2 -or @($place.images | Where-Object { -not (Test-Path -LiteralPath (Join-Path (Split-Path $path -Parent) $_) -PathType Leaf) }).Count -gt 0) {
        $failures.Add("$label : exactly two existing generated image files are required.")
    }

    $score = $place.scores
    $sum = 0
    foreach ($key in $limits.Keys) {
        $value = $score.$key
        if ($null -eq $value -or $value -lt 0 -or $value -gt $limits[$key]) { $failures.Add("$label : score $key must be between 0 and $($limits[$key]).") }
        else { $sum += [int]$value }
    }
    if ([int]$score.total -ne $sum) { $failures.Add("$label : total score must match the category sum ($sum).") }
    if ($sum -lt 90) { $failures.Add("$label : score is below the 90 point threshold ($sum).") }
    if (-not $score.reasoning) { $failures.Add("$label : score evidence/reasoning is required.") }

    foreach ($check in $requiredChecks) {
        if ($place.mandatory_checks.$check -ne $true) { $failures.Add("$label : mandatory check not passed: $check") }
    }
    if (-not $place.generated_image_disclosure) { $failures.Add("$label : generated-image disclosure record is required.") }
}

if ($failures.Count) {
    Write-Output 'EDITORIAL V2 QA: FAIL'
    $failures | ForEach-Object { Write-Output "- $_" }
    exit 1
}

Write-Output ("EDITORIAL V2 QA: PASS ({0} item(s); all scores ≥90, required checks present)." -f $places.Count)
Write-Output 'This validates recorded fields and constraints. Human factual review, visual inspection, spelling, and score judgment are still required.'
