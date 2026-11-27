# ==============================================================================
# PROJECT 03 - MARKETING DASHBOARD
# Auto-Run Script (PowerShell)
# Double-click RUN_PROJECT_03.bat to launch
# ==============================================================================

$ErrorActionPreference = 'Continue'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
cd $scriptDir

# --- Find Node.js ---
function Find-Node {
    if (Get-Command node -ErrorAction SilentlyContinue) {
        return (Get-Command node -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty Source)
    }
    $paths = @(
        "C:\Users\Jfx\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe",
        "C:\Program Files\nodejs\node.exe"
    )
    foreach ($p in $paths) { if (Test-Path $p) { return $p } }
    return $null
}

$nodePath = Find-Node
if (-not $nodePath) {
    Write-Host "  [X] Node.js not found. Install Node.js 18+ from https://nodejs.org" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "  [OK] Node.js: $nodePath" -ForegroundColor Green
& $nodePath --version 2>&1 | ForEach-Object { Write-Host "         $_" -ForegroundColor Gray }

# --- Find pnpm or npm ---
function Find-Pnpm {
    if (Get-Command pnpm -ErrorAction SilentlyContinue) {
        return (Get-Command pnpm -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty Source)
    }
    $paths = @(
        "C:\Users\Jfx\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs",
        "C:\Users\Jfx\AppData\Local\pnpm\pnpm.js"
    )
    foreach ($p in $paths) { if (Test-Path $p) { return $p } }
    return $null
}

function Find-Npm {
    if (Get-Command npm -ErrorAction SilentlyContinue) {
        return (Get-Command npm -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty Source)
    }
    $paths = @(
        "C:\Users\Jfx\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\node_modules\npm\bin\npm-cli.js",
        "C:\Program Files\nodejs\npm.exe"
    )
    foreach ($p in $paths) { if (Test-Path $p) { return $p } }
    return $null
}

$pnpmPath = Find-Pnpm
$npmPath = Find-Npm
$useNpm = $false

if (-not $pnpmPath -and -not $npmPath) {
    Write-Host "  [X] Neither pnpm nor npm found. Cannot install dependencies." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

if ($pnpmPath) {
    Write-Host "  [OK] pnpm: $pnpmPath" -ForegroundColor Green
    $pkgMgr = $pnpmPath
    $pkgArgs = @("install")
} else {
    Write-Host "  [OK] npm: $npmPath" -ForegroundColor Green
    $pkgMgr = $npmPath
    $pkgArgs = @("install")
    $useNpm = $true
}

# --- Install dependencies ---
Write-Host "  [*] Installing Node.js dependencies..." -ForegroundColor Yellow
& $nodePath $pkgMgr $pkgArgs --prefix $scriptDir 2>&1 | Out-Null
if ($LASTEXITCODE -eq 0) {
    Write-Host "  [OK] Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  [!] Some dependencies may have failed (continuing anyway)" -ForegroundColor Yellow
}

# --- Launch dev server ---
Write-Host "  [*] Starting dev server on http://localhost:5173..." -ForegroundColor Yellow
if ($pnpmPath) {
    $proc = Start-Process -FilePath $nodePath -ArgumentList $pnpmPath, "run", "dev" -WorkingDirectory $scriptDir -WindowStyle Hidden -PassThru
} else {
    $proc = Start-Process -FilePath $nodePath -ArgumentList $npmPath, "run", "dev" -WorkingDirectory $scriptDir -WindowStyle Hidden -PassThru
}

$start = Get-Date
$ready = $false
while ((Get-Date) -lt $start.AddSeconds(30)) {
    try { $s = New-Object System.Net.Sockets.TcpClient('127.0.0.1', 5173); $s.Close(); $ready = $true; break } catch { Start-Sleep -Milliseconds 500 }
}
if ($ready) {
    Write-Host "  [OK] Marketing Dashboard is ready at http://localhost:5173" -ForegroundColor Green
    Start-Process "http://localhost:5173"
} else {
    Write-Host "  [!] Server may still be starting" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "  PROJECT 03 IS RUNNING!" -ForegroundColor Green
Write-Host "  URL: http://localhost:5173" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Keep this window open. Press Ctrl+C to stop." -ForegroundColor Yellow
Write-Host ""

try { while ($true) { Start-Sleep -Seconds 5 } } catch {
    try { $proc.Kill() } catch {}
    Write-Host "Server stopped." -ForegroundColor Green
}