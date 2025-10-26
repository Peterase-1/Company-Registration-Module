@echo off
REM Vercel Deployment Script for Company Registration Frontend
REM This script helps prepare and deploy the frontend to Vercel

echo 🚀 Starting Vercel deployment process...

REM Check if we're in the right directory
if not exist "package.json" (
    echo [ERROR] package.json not found. Please run this script from the frontend directory.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo [INFO] Installing dependencies...
npm install
if errorlevel 1 (
    echo [ERROR] Failed to install dependencies.
    pause
    exit /b 1
)

echo [INFO] Running linting...
npm run lint
if errorlevel 1 (
    echo [WARNING] Linting failed. Please fix the issues before deploying.
    set /p continue="Do you want to continue anyway? (y/N): "
    if /i not "%continue%"=="y" (
        exit /b 1
    )
)

echo [INFO] Running tests...
npm test -- --passWithNoTests
if errorlevel 1 (
    echo [WARNING] Tests failed. Please fix the issues before deploying.
    set /p continue="Do you want to continue anyway? (y/N): "
    if /i not "%continue%"=="y" (
        exit /b 1
    )
)

echo [INFO] Building for production...
npm run build:vercel
if errorlevel 1 (
    echo [ERROR] Build failed. Please fix the build errors before deploying.
    pause
    exit /b 1
)

echo [SUCCESS] Build completed successfully!

REM Check if Vercel CLI is installed
vercel --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Vercel CLI is not installed.
    set /p install="Do you want to install it now? (y/N): "
    if /i "%install%"=="y" (
        echo [INFO] Installing Vercel CLI...
        npm install -g vercel
        if errorlevel 1 (
            echo [ERROR] Failed to install Vercel CLI.
            pause
            exit /b 1
        )
    ) else (
        echo [INFO] Skipping Vercel CLI installation.
        echo [INFO] You can deploy manually through the Vercel dashboard.
        pause
        exit /b 0
    )
)

REM Check if user is logged in to Vercel
vercel whoami >nul 2>&1
if errorlevel 1 (
    echo [INFO] Please log in to Vercel...
    vercel login
)

echo [INFO] Deploying to Vercel...
vercel --prod
if errorlevel 1 (
    echo [ERROR] Deployment failed. Please check the error messages above.
    pause
    exit /b 1
) else (
    echo [SUCCESS] Deployment completed successfully!
    echo [INFO] Your app is now live on Vercel!
)

echo.
echo [SUCCESS] 🎉 Deployment process completed!
echo [INFO] Next steps:
echo 1. Set up environment variables in Vercel dashboard
echo 2. Configure your backend API URL
echo 3. Test all functionality on the live site
echo 4. Set up monitoring and analytics
echo.
echo [INFO] For more information, see: docs/deployment/VERCEL_DEPLOYMENT_GUIDE.md
pause
