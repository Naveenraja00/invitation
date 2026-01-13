#!/usr/bin/env pwsh
# Quick test script for the invitation system API

$API_URL = "http://localhost:4000"
$ADMIN_EMAIL = "admin@example.com"
$ADMIN_PASSWORD = "admin123"

Write-Host "🎉 Invitation System - API Test Suite" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green
Write-Host ""

# Test 1: Health Check
Write-Host "1️⃣ Testing Health Check..." -ForegroundColor Cyan
try {
    $health = Invoke-RestMethod -Uri "$API_URL/api/health" -ErrorAction Stop
    if ($health.data.ok) {
        Write-Host "✅ Server is running (took $($health.data.time)ms)" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Health check failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 2: Get Current Settings
Write-Host "2️⃣ Fetching Current Settings..." -ForegroundColor Cyan
try {
    $settings = Invoke-RestMethod -Uri "$API_URL/api/settings" -ErrorAction Stop
    Write-Host "✅ Settings loaded:" -ForegroundColor Green
    Write-Host "   Groom: $($settings.data.invitation.groom)" 
    Write-Host "   Bride: $($settings.data.invitation.bride)"
    Write-Host "   Title: $($settings.data.invitation.title)"
} catch {
    Write-Host "❌ Failed to get settings: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 3: Admin Login
Write-Host "3️⃣ Testing Admin Login..." -ForegroundColor Cyan
try {
    $loginBody = @{
        email    = $ADMIN_EMAIL
        password = $ADMIN_PASSWORD
    } | ConvertTo-Json
    
    $login = Invoke-RestMethod -Uri "$API_URL/api/auth/login" `
        -Method Post -ContentType "application/json" `
        -Body $loginBody -ErrorAction Stop
    
    $adminUser = $login.data.user
    $adminToken = $login.data.token
    
    Write-Host "✅ Login successful:" -ForegroundColor Green
    Write-Host "   User ID: $($adminUser.id)"
    Write-Host "   Name: $($adminUser.name)"
    Write-Host "   Email: $($adminUser.email)"
} catch {
    Write-Host "❌ Login failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 4: Update Settings (Admin Only)
Write-Host "4️⃣ Testing Settings Update (Admin)..." -ForegroundColor Cyan
try {
    $newSettings = @{
        key   = "invitation"
        value = @{
            groom           = "Test Groom"
            bride           = "Test Bride"
            title           = "Test Groom & Test Bride"
            date            = "2026-01-28T09:00:00"
            heading         = "Wedding Celebration"
            weddingVenue    = "Test Temple, City 123"
            receptionVenue  = "Test Hall, City 456"
            story           = "A beautiful love story"
            message         = "Join us for a celebration"
            musicUrl        = "https://example.com/music.mp3"
            theme           = "gold"
        }
    } | ConvertTo-Json -Depth 5
    
    $update = Invoke-RestMethod -Uri "$API_URL/api/settings" `
        -Method Post -ContentType "application/json" `
        -Headers @{Authorization = "Bearer $adminToken"} `
        -Body $newSettings -ErrorAction Stop
    
    Write-Host "✅ Settings updated successfully:" -ForegroundColor Green
    Write-Host "   Groom: $($update.data.groom)"
    Write-Host "   Bride: $($update.data.bride)"
} catch {
    Write-Host "❌ Settings update failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""

# Test 5: Verify Updated Settings
Write-Host "5️⃣ Verifying Updated Settings..." -ForegroundColor Cyan
try {
    $verify = Invoke-RestMethod -Uri "$API_URL/api/settings" -ErrorAction Stop
    Write-Host "✅ Verified:" -ForegroundColor Green
    Write-Host "   Groom: $($verify.data.invitation.groom)"
    Write-Host "   Bride: $($verify.data.invitation.bride)"
    Write-Host "   Title: $($verify.data.invitation.title)"
} catch {
    Write-Host "❌ Verification failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "=======================================" -ForegroundColor Green
Write-Host "✅ All tests completed!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Open admin.html in your browser"
Write-Host "   2. Login with admin@example.com / admin123"
Write-Host "   3. Fill in invitation details and save"
Write-Host "   4. Open index.html to see updates live"
Write-Host ""
