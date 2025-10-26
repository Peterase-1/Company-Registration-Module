#!/bin/bash

# Vercel Deployment Script for Company Registration Frontend
# This script helps prepare and deploy the frontend to Vercel

echo "🚀 Starting Vercel deployment process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the frontend directory."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    print_error "Failed to install dependencies."
    exit 1
fi

print_status "Running linting..."
npm run lint

if [ $? -ne 0 ]; then
    print_warning "Linting failed. Please fix the issues before deploying."
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

print_status "Running tests..."
npm test -- --passWithNoTests

if [ $? -ne 0 ]; then
    print_warning "Tests failed. Please fix the issues before deploying."
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

print_status "Building for production..."
npm run build:vercel

if [ $? -ne 0 ]; then
    print_error "Build failed. Please fix the build errors before deploying."
    exit 1
fi

print_success "Build completed successfully!"

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    print_warning "Vercel CLI is not installed."
    read -p "Do you want to install it now? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_status "Installing Vercel CLI..."
        npm install -g vercel
        if [ $? -ne 0 ]; then
            print_error "Failed to install Vercel CLI."
            exit 1
        fi
    else
        print_status "Skipping Vercel CLI installation."
        print_status "You can deploy manually through the Vercel dashboard."
        exit 0
    fi
fi

# Check if user is logged in to Vercel
if ! vercel whoami &> /dev/null; then
    print_status "Please log in to Vercel..."
    vercel login
fi

print_status "Deploying to Vercel..."
vercel --prod

if [ $? -eq 0 ]; then
    print_success "Deployment completed successfully!"
    print_status "Your app is now live on Vercel!"
else
    print_error "Deployment failed. Please check the error messages above."
    exit 1
fi

echo
print_success "🎉 Deployment process completed!"
print_status "Next steps:"
echo "1. Set up environment variables in Vercel dashboard"
echo "2. Configure your backend API URL"
echo "3. Test all functionality on the live site"
echo "4. Set up monitoring and analytics"
echo
print_status "For more information, see: docs/deployment/VERCEL_DEPLOYMENT_GUIDE.md"
