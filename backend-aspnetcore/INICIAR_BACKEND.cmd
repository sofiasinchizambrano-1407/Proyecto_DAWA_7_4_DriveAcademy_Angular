@echo off
setlocal
cd /d "%~dp0"
title DriveAcademy - ASP.NET Core API
where dotnet >nul 2>&1
if errorlevel 1 (
 echo ERROR: No se encontro .NET SDK 8. Instala el SDK 8 o superior.
 pause
 exit /b 1
)
echo Iniciando API en http://localhost:5077/api/cursos ...
dotnet run --urls "http://localhost:5077"
if errorlevel 1 (echo ERROR al iniciar la API. & pause & exit /b 1)
pause
