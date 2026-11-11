@echo off
setlocal
cd /d "%~dp0"
title DriveAcademy - Angular
where node >nul 2>&1
if errorlevel 1 (
 echo ERROR: Node.js no esta instalado. Instala Node.js LTS.
 pause
 exit /b 1
)
if not exist "node_modules\@angular\cli" (
 echo Instalando dependencias Angular...
 call npm.cmd install
 if errorlevel 1 (echo ERROR al instalar dependencias. & pause & exit /b 1)
)
echo Iniciando frontend en http://localhost:4200 ...
call npm.cmd start
if errorlevel 1 (echo ERROR al iniciar Angular. & pause & exit /b 1)
pause
