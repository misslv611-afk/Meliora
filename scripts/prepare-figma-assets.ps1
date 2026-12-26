$ErrorActionPreference = "Stop"

# Run from the Meliora repository root:
#   powershell -ExecutionPolicy Bypass -File .\scripts\prepare-figma-assets.ps1

$repoRoot = Split-Path -Parent $PSScriptRoot
$figmaDir = Join-Path $repoRoot "src\figma"
$assetDir = Join-Path $repoRoot "public\figma-assets"
New-Item -ItemType Directory -Force -Path $assetDir | Out-Null

$files = Get-ChildItem -LiteralPath $figmaDir -Filter "*.tsx" -File
if (-not $files) { throw "No Figma-exported TSX files were found in src\figma." }

$downloaded = 0
$rewritten = 0
foreach ($file in $files) {
    $content = Get-Content -LiteralPath $file.FullName -Raw
    $prefixMatch = [regex]::Match($content, 'const\s+assetPathPrefix\s*=\s*"([^"]+)"')
    if (-not $prefixMatch.Success) { continue }
    $prefix = $prefixMatch.Groups[1].Value
    $assetNames = [regex]::Matches($content, '\$\{assetPathPrefix\}/([a-f0-9]+\.(?:svg|png|jpe?g|webp))') |
        ForEach-Object { $_.Groups[1].Value } |
        Select-Object -Unique

    foreach ($assetName in $assetNames) {
        $destination = Join-Path $assetDir $assetName
        if (-not (Test-Path -LiteralPath $destination)) {
            $assetUrl = "$prefix/$assetName"
            Write-Host "Downloading $assetName ..."
            Invoke-WebRequest -Uri $assetUrl -OutFile $destination
            if ((Get-Item -LiteralPath $destination).Length -le 0) {
                throw "Downloaded asset is empty: $assetName"
            }
            $downloaded++
        }
        $content = $content.Replace("`${assetPathPrefix}/$assetName", "/figma-assets/$assetName")
        $rewritten++
    }

    # Figma appends explanatory notes after the React component. They are not valid TSX.
    $markers = @("`nSUPER CRITICAL:", "`nComponent descriptions:")
    $cut = -1
    foreach ($markerText in $markers) {
        $index = $content.IndexOf($markerText)
        if ($index -ge 0 -and ($cut -lt 0 -or $index -lt $cut)) { $cut = $index }
    }
    if ($cut -ge 0) { $content = $content.Substring(0, $cut).TrimEnd() + "`n" }

    Set-Content -LiteralPath $file.FullName -Value $content -Encoding utf8
}

# Remove the now-unused temporary URL prefix from every generated file.
foreach ($file in $files) {
    $content = Get-Content -LiteralPath $file.FullName -Raw
    $content = [regex]::Replace($content, '(?m)^const\s+assetPathPrefix\s*=\s*"https://www\.figma\.com/api/mcp/asset/[^"]+";\r?\n', '')
    Set-Content -LiteralPath $file.FullName -Value $content -Encoding utf8
}

$remaining = Select-String -Path (Join-Path $figmaDir "*.tsx") -Pattern 'https://www\.figma\.com/api/mcp/asset/|\$\{assetPathPrefix\}' -ErrorAction SilentlyContinue
if ($remaining) { throw "Temporary Figma asset references remain. Check the files listed above." }

Write-Host ""
Write-Host "Figma asset preparation complete."
Write-Host "New assets downloaded: $downloaded"
Write-Host "Asset references rewritten: $rewritten"
Write-Host "Assets saved in: public\figma-assets"
