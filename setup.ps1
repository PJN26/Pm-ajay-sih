# PM-AJAY CONNECT - Automated Setup Script
# Run this in PowerShell as Administrator

Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║       PM-AJAY CONNECT - Automated Setup Script        ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Function to check if command exists
function Test-Command {
    param($Command)
    try {
        if (Get-Command $Command -ErrorAction Stop) {
            return $true
        }
    }
    catch {
        return $false
    }
}

# Check prerequisites
Write-Host "🔍 Checking prerequisites..." -ForegroundColor Yellow
Write-Host ""

$prerequisites = @()

# Check Node.js
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found" -ForegroundColor Red
    $prerequisites += "Node.js (https://nodejs.org/)"
}

# Check npm
if (Test-Command "npm") {
    $npmVersion = npm --version
    Write-Host "✅ npm: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm not found" -ForegroundColor Red
}

# Check PostgreSQL
if (Test-Command "psql") {
    $pgVersion = psql --version
    Write-Host "✅ PostgreSQL: $pgVersion" -ForegroundColor Green
} else {
    Write-Host "❌ PostgreSQL not found" -ForegroundColor Red
    $prerequisites += "PostgreSQL (https://www.postgresql.org/download/)"
}

Write-Host ""

if ($prerequisites.Count -gt 0) {
    Write-Host "❌ Missing prerequisites. Please install:" -ForegroundColor Red
    foreach ($prereq in $prerequisites) {
        Write-Host "   - $prereq" -ForegroundColor Yellow
    }
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ All prerequisites found!" -ForegroundColor Green
Write-Host ""

# Get database password
Write-Host "🔐 PostgreSQL Configuration" -ForegroundColor Yellow
$dbPassword = Read-Host "Enter PostgreSQL password for user 'postgres'" -AsSecureString
$dbPasswordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($dbPassword)
)

Write-Host ""
Write-Host "📦 Starting setup..." -ForegroundColor Yellow
Write-Host ""

# Start PostgreSQL service
Write-Host "🔄 Starting PostgreSQL service..." -ForegroundColor Cyan
try {
    Start-Service postgresql-x64-14 -ErrorAction Stop
    Write-Host "✅ PostgreSQL service started" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Could not start PostgreSQL service (might already be running)" -ForegroundColor Yellow
}

Write-Host ""

# Create database
Write-Host "🗄️  Creating database..." -ForegroundColor Cyan
$env:PGPASSWORD = $dbPasswordPlain
$createDbResult = psql -U postgres -c "CREATE DATABASE pmajay_connect;" 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Database 'pmajay_connect' created" -ForegroundColor Green
} else {
    Write-Host "⚠️  Database might already exist" -ForegroundColor Yellow
}

Write-Host ""

# Setup Backend
Write-Host "⚙️  Setting up backend..." -ForegroundColor Cyan
Set-Location "backend"

# Install backend dependencies
Write-Host "📦 Installing backend dependencies..." -ForegroundColor Cyan
npm install --silent
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install backend dependencies" -ForegroundColor Red
    exit 1
}

# Create .env file
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating backend .env file..." -ForegroundColor Cyan
    Copy-Item ".env.example" ".env"
    
    # Update database password in .env
    (Get-Content ".env") -replace 'DB_PASSWORD=your_password', "DB_PASSWORD=$dbPasswordPlain" | Set-Content ".env"
    
    # Generate random JWT secret
    $jwtSecret = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
    (Get-Content ".env") -replace 'JWT_SECRET=your-super-secret-jwt-key-change-this-in-production', "JWT_SECRET=$jwtSecret" | Set-Content ".env"
    
    Write-Host "✅ Backend .env file created" -ForegroundColor Green
}

# Run migrations
Write-Host "🔄 Running database migrations..." -ForegroundColor Cyan
npm run migrate
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Database migrations completed" -ForegroundColor Green
} else {
    Write-Host "❌ Database migration failed" -ForegroundColor Red
    exit 1
}

# Seed database
Write-Host "🌱 Seeding database..." -ForegroundColor Cyan
npm run seed
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Database seeded successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Database seeding failed" -ForegroundColor Red
    exit 1
}

Set-Location ".."

Write-Host ""

# Setup Frontend
Write-Host "⚙️  Setting up frontend..." -ForegroundColor Cyan
Set-Location "frontend"

# Install frontend dependencies
Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Cyan
npm install --silent
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
    exit 1
}

# Create .env file
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating frontend .env file..." -ForegroundColor Cyan
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Frontend .env file created" -ForegroundColor Green
}

Set-Location ".."

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              ✅ SETUP COMPLETED SUCCESSFULLY!          ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Start Backend Server:" -ForegroundColor Cyan
Write-Host "   cd backend" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "2. Start Frontend (in a new terminal):" -ForegroundColor Cyan
Write-Host "   cd frontend" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "3. Open browser and go to:" -ForegroundColor Cyan
Write-Host "   http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "🔑 Default Login Credentials:" -ForegroundColor Yellow
Write-Host "   Username: central_admin" -ForegroundColor White
Write-Host "   Password: Admin@123" -ForegroundColor White
Write-Host ""

$startServers = Read-Host "Would you like to start the servers now? (Y/N)"
if ($startServers -eq "Y" -or $startServers -eq "y") {
    Write-Host ""
    Write-Host "🚀 Starting servers..." -ForegroundColor Green
    Write-Host ""
    
    # Start backend in new window
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm run dev"
    
    # Wait a moment for backend to start
    Start-Sleep -Seconds 3
    
    # Start frontend in new window
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev"
    
    Write-Host "✅ Servers started in separate windows!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Wait for both servers to start, then open:" -ForegroundColor Yellow
    Write-Host "http://localhost:3000" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Happy coding! 🎉" -ForegroundColor Magenta
Write-Host ""
Read-Host "Press Enter to exit"
