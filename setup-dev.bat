@echo off
echo ========================================
echo Company Registration Module Setup
echo ========================================
echo.

echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Backend installation failed!
    pause
    exit /b 1
)

echo.
echo Installing frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Copy backend\env.example to backend\.env
echo 2. Edit backend\.env with your credentials
echo 3. Import company_db into PostgreSQL
echo 4. Run: npm run dev (in both backend and frontend folders)
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
pause


