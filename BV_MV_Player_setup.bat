@echo off
REM ============================================================
REM BV MV Player (setup) - Copyright 2026 BV_korea. All rights reserved.
REM Downloads the newest installer from GitHub and runs it.
REM Running it again updates to the newest version.
REM ============================================================
chcp 65001 >nul
setlocal
title BV MV Player setup
set "URL=https://github.com/syoa12345-beep/BV_Player2/releases/latest/download/BV_MV_Player_Setup.exe"
set "F=%TEMP%\BV_MV_Player_Setup.exe"
echo ============================================================
echo  BV MV Player - installing / updating to the newest version
echo ============================================================
echo [1/2] Downloading ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "try{[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $ProgressPreference='SilentlyContinue'; Invoke-WebRequest -UseBasicParsing -Uri '%URL%' -OutFile '%F%'}catch{ Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 ( echo Download failed - check the internet connection and the GitHub release. & pause & exit /b 1 )
echo [2/2] Running the installer ... (if "Windows protected your PC" appears: More info - Run anyway)
taskkill /f /im "BV MV Player.exe" >nul 2>nul
start "" "%F%"
exit /b 0
