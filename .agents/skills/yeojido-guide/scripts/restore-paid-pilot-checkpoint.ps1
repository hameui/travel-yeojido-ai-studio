[CmdletBinding()]
param([Parameter(Mandatory)][string]$OutputPath)

$ErrorActionPreference = 'Stop'
$repository = $env:GITHUB_REPOSITORY
$token = $env:GITHUB_TOKEN
$currentRun = $env:GITHUB_RUN_ID
if (-not $repository -or -not $token -or -not $currentRun) { throw 'GitHub read-only run context is unavailable; refusing to start a paid pilot.' }

$headers = @{
    Authorization = "Bearer $token"
    Accept = 'application/vnd.github+json'
    'X-GitHub-Api-Version' = '2022-11-28'
}
$runsUri = "https://api.github.com/repos/$repository/actions/workflows/yeojido-paid-pilot.yml/runs?branch=feature%2Fyeojido-automation-pilot&per_page=100"
$runs = (Invoke-RestMethod -Method Get -Uri $runsUri -Headers $headers).workflow_runs |
    Where-Object { $_.id.ToString() -ne $currentRun -and $_.event -eq 'workflow_dispatch' -and $_.head_branch -eq 'feature/yeojido-automation-pilot' } |
    Sort-Object created_at -Descending

$priorPaidRun = $null
foreach ($run in $runs) {
    if ($run.status -ne 'completed') { throw 'A prior paid pilot is still running or unfinished; refusing a duplicate run.' }
    $jobsUri = "https://api.github.com/repos/$repository/actions/runs/$($run.id)/jobs?per_page=100"
    $jobs = (Invoke-RestMethod -Method Get -Uri $jobsUri -Headers $headers).jobs
    $paidJob = $jobs | Where-Object { $_.name -eq 'mindungsan-paid-pilot' } | Select-Object -First 1
    if (-not $paidJob -or $paidJob.conclusion -eq 'skipped') { continue }
    $priorPaidRun = $run
    break
}

if (-not $priorPaidRun) {
    Write-Output 'PAID_PILOT_CHECKPOINT: no prior paid job; first authorized run may proceed.'
    exit 0
}

$artifactsUri = "https://api.github.com/repos/$repository/actions/artifacts?per_page=100"
$artifact = (Invoke-RestMethod -Method Get -Uri $artifactsUri -Headers $headers).artifacts |
    Where-Object { $_.name -eq 'yeojido-mindungsan-paid-state' -and -not $_.expired -and $_.workflow_run.id.ToString() -eq $priorPaidRun.id.ToString() } |
    Select-Object -First 1
if (-not $artifact) { throw 'A previous paid pilot exists but its checkpoint artifact is unavailable or expired; no generation request was made.' }

$destination = [IO.Path]::GetFullPath($OutputPath)
New-Item -ItemType Directory -Force -Path $destination | Out-Null
$archivePath = Join-Path $env:RUNNER_TEMP "yeojido-paid-checkpoint-$currentRun.zip"
Invoke-WebRequest -Method Get -Uri $artifact.archive_download_url -Headers $headers -OutFile $archivePath
Expand-Archive -LiteralPath $archivePath -DestinationPath $destination -Force
$statePath = Join-Path $destination 'run-state.json'
if (-not (Test-Path -LiteralPath $statePath)) { throw 'Prior paid checkpoint archive has no run-state.json; refusing to make a request.' }
Write-Output 'PAID_PILOT_CHECKPOINT: restored prior state; the production engine will skip completed images or stop on uncertain billing.'
