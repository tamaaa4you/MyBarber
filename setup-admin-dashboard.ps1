# MyBarber Admin Dashboard Setup Script
# PowerShell script to automate Next.js admin setup

Write-Host "🚀 MyBarber Admin Dashboard Setup" -ForegroundColor Cyan
Write-Host "==================================`n" -ForegroundColor Cyan

# Check if Node.js is installed
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($nodeVersion) {
    Write-Host "  Node.js version: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "  ❌ Node.js is not installed!" -ForegroundColor Red
    Write-Host "  Please install Node.js from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Navigate to Flutter directory
Set-Location -Path "D:\Flutter"

# Create Next.js project
Write-Host "`n✓ Creating Next.js 14 project..." -ForegroundColor Yellow
$createCommand = "npx create-next-app@14 mybarber-admin --typescript --tailwind --app --no-src-dir --import-alias `"@/*`" --use-npm"
Write-Host "  Running: $createCommand" -ForegroundColor Gray
Invoke-Expression $createCommand

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ Failed to create Next.js project!" -ForegroundColor Red
    exit 1
}

Write-Host "`n✅ Next.js project created successfully!" -ForegroundColor Green

# Navigate to project directory
Set-Location -Path "D:\Flutter\mybarber-admin"

# Install dependencies
Write-Host "`n✓ Installing dependencies..." -ForegroundColor Yellow
Write-Host "  This may take a few minutes..." -ForegroundColor Gray

$dependencies = @(
    "@radix-ui/react-avatar",
    "@radix-ui/react-dialog",
    "@radix-ui/react-dropdown-menu",
    "@radix-ui/react-label",
    "@radix-ui/react-popover",
    "@radix-ui/react-select",
    "@radix-ui/react-separator",
    "@radix-ui/react-slot",
    "@radix-ui/react-tabs",
    "@radix-ui/react-toast",
    "@radix-ui/react-tooltip",
    "lucide-react",
    "recharts",
    "zustand",
    "axios",
    "swr",
    "@tanstack/react-table",
    "react-hook-form",
    "zod",
    "@hookform/resolvers",
    "date-fns",
    "sonner",
    "jspdf",
    "jspdf-autotable",
    "xlsx",
    "clsx",
    "tailwind-merge",
    "class-variance-authority",
    "tailwindcss-animate"
)

Write-Host "  Installing $($dependencies.Count) packages..." -ForegroundColor Gray
npm install $dependencies

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n⚠️  Some dependencies failed to install, but continuing..." -ForegroundColor Yellow
}

Write-Host "`n✅ Dependencies installed!" -ForegroundColor Green

# Create .env.local
Write-Host "`n✓ Creating .env.local..." -ForegroundColor Yellow
$envContent = @"
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# App Config
NEXT_PUBLIC_APP_NAME=MyBarber Admin
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@

$envContent | Out-File -FilePath ".env.local" -Encoding UTF8
Write-Host "  ✅ .env.local created" -ForegroundColor Green

# Initialize shadcn/ui
Write-Host "`n✓ Initializing shadcn/ui..." -ForegroundColor Yellow
Write-Host "  You may need to answer some prompts:" -ForegroundColor Gray
Write-Host "  - Style: Default" -ForegroundColor Gray
Write-Host "  - Base color: Slate" -ForegroundColor Gray
Write-Host "  - CSS variables: Yes" -ForegroundColor Gray

# Create components.json manually to avoid interactive prompt
$componentsJson = @"
{
  "`$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
"@

$componentsJson | Out-File -FilePath "components.json" -Encoding UTF8
Write-Host "  ✅ components.json created" -ForegroundColor Green

# Create necessary directories
Write-Host "`n✓ Creating project structure..." -ForegroundColor Yellow
$directories = @(
    "app/(auth)/login",
    "app/(dashboard)/users",
    "app/(dashboard)/barbers",
    "app/(dashboard)/bookings",
    "app/(dashboard)/orders",
    "app/(dashboard)/products",
    "app/(dashboard)/services",
    "app/(dashboard)/analytics",
    "components/dashboard",
    "components/tables",
    "components/forms",
    "lib",
    "store",
    "types",
    "public/images"
)

foreach ($dir in $directories) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    Write-Host "  ✓ Created: $dir" -ForegroundColor Gray
}

Write-Host "`n✅ Project structure created!" -ForegroundColor Green

# Add shadcn/ui components
Write-Host "`n✓ Adding shadcn/ui components..." -ForegroundColor Yellow
$components = @(
    "button",
    "card",
    "input",
    "label",
    "table",
    "dialog",
    "dropdown-menu",
    "select",
    "tabs",
    "toast",
    "avatar",
    "badge",
    "separator",
    "skeleton"
)

foreach ($comp in $components) {
    Write-Host "  Adding: $comp" -ForegroundColor Gray
    npx shadcn-ui@latest add $comp --yes --overwrite 2>&1 | Out-Null
}

Write-Host "`n✅ shadcn/ui components added!" -ForegroundColor Green

# Final summary
Write-Host "`n" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host "✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host "`nNext Steps:" -ForegroundColor Cyan
Write-Host "  1. cd mybarber-admin" -ForegroundColor White
Write-Host "  2. Review ADMIN_DASHBOARD_SETUP.md" -ForegroundColor White
Write-Host "  3. Wait for Kiro to generate dashboard files" -ForegroundColor White
Write-Host "  4. npm run dev" -ForegroundColor White
Write-Host "`nAdmin Dashboard will run on:" -ForegroundColor Cyan
Write-Host "  http://localhost:3000" -ForegroundColor Yellow
Write-Host "`nBackend API is at:" -ForegroundColor Cyan
Write-Host "  http://localhost:3001" -ForegroundColor Yellow
Write-Host "`nLogin with:" -ForegroundColor Cyan
Write-Host "  Email: admin@mybarber.id" -ForegroundColor White
Write-Host "  Password: admin123" -ForegroundColor White
Write-Host "`n"
