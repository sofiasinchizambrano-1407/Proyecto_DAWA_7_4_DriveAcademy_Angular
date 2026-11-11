@echo off
setlocal
cd /d "%~dp0"
title DriveAcademy - Servidor Angular

echo ==========================================
echo       DRIVEACADEMY - CURSOS DE MANEJO
echo ==========================================
echo.
where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js no esta instalado o no esta en PATH.
  echo Instala una version de Node.js compatible con Angular 22 desde https://nodejs.org/
  pause
  exit /b 1
)
where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo [ERROR] No se encontro npm.cmd.
  echo Reinstala Node.js incluyendo npm y abre este archivo nuevamente.
  pause
  exit /b 1
)

if not exist "node_modules\@angular\cli\bin\ng.js" (
  echo [1/2] Instalando dependencias del proyecto...
  call npm.cmd install
  if errorlevel 1 (
    echo.
    echo [ERROR] Fallo la instalacion. Revisa el mensaje anterior.
    pause
    exit /b 1
  )
) else (
  echo [1/2] Dependencias ya instaladas.
)

echo.
echo [2/2] Iniciando servidor Angular...
echo Abre http://localhost:4200/ en tu navegador.
echo Para detener el servidor, pulsa Ctrl+C.
echo.
call npm.cmd start
if errorlevel 1 (
  echo.
  echo [ERROR] No se pudo iniciar Angular. Revisa el mensaje anterior.
  pause
  exit /b 1
)
pause
endlocal
