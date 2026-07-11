# PageMate 스토어 업로드용 패키징 스크립트
# 사용법: PowerShell에서  .\build.ps1  실행 → dist\pagemate-vX.Y.Z.zip 생성

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

# manifest에서 버전 읽기
$manifest = Get-Content "$root\manifest.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$version = $manifest.version

# 확장에 실제로 포함될 파일만 선별 (문서/빌드 파일 제외)
$include = @(
    "manifest.json",
    "popup.html",
    "popup.css",
    "popup.js",
    "background.js",
    "icons"
)

$staging = Join-Path $env:TEMP "pagemate-build"
if (Test-Path $staging) { Remove-Item $staging -Recurse -Force }
New-Item -ItemType Directory -Force $staging | Out-Null

foreach ($item in $include) {
    Copy-Item (Join-Path $root $item) -Destination $staging -Recurse
}

$distDir = Join-Path $root "dist"
New-Item -ItemType Directory -Force $distDir | Out-Null
$zipPath = Join-Path $distDir "pagemate-v$version.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Compress-Archive -Path "$staging\*" -DestinationPath $zipPath
Remove-Item $staging -Recurse -Force

Write-Host "패키징 완료: $zipPath"
