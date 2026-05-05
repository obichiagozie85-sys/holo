@echo off
title FootballIQ

echo.
echo   FootballIQ - Starting...
echo   ========================
echo.

:: Check Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo   ERROR: Node.js is not installed.
    echo   Download it from https://nodejs.org and install it, then run this again.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VER=%%i
echo   Node.js %NODE_VER% found

:: Check .env exists
if not exist "backend\.env" (
    echo.
    echo   ERROR: backend\.env not found.
    echo   Copy backend\.env.example to backend\.env
    echo   and fill in your API keys.
    pause
    exit /b 1
)

echo   backend\.env found

echo.
echo   Installing backend packages...
cd backend
call npm install --silent
cd ..

echo   Installing frontend packages...
cd frontend
call npm install --silent
cd ..

echo.
echo   Starting backend server...
start "FootballIQ Backend" cmd /k "cd /d %~dp0backend && node server.js"

timeout /t 2 /nobreak >nul

echo   Starting frontend...
start "FootballIQ Frontend" cmd /k "cd /d %~dp0frontend && npx vite"

timeout /t 4 /nobreak >nul

echo.
echo   ============================================
echo    Open http://localhost:5173 in your browser
echo   ============================================
echo.
echo   Two windows have opened - keep them running.
echo   Close them to stop the servers.
echo.

:: Open browser automatically
start "" "http://localhost:5173"

pause
