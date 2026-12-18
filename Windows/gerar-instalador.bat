@echo off
setlocal
cd /d "%~dp0"
echo ========================================
echo   GERADOR DE OS - GERAR INSTALADOR
echo ========================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao encontrado. Instale a versao LTS em https://nodejs.org/ e tente novamente.
  pause
  exit /b 1
)
echo Instalando dependencias...
npm install
if errorlevel 1 (
  echo Falha ao instalar dependencias.
  pause
  exit /b 1
)
echo.
echo Gerando instalador Windows...
npm run dist:win
if errorlevel 1 (
  echo Falha ao gerar o instalador. Verifique os erros acima.
  pause
  exit /b 1
)
echo.
echo Instalador gerado na pasta Windows\release\
explorer "%~dp0release"
pause
