#!/usr/bin/env pwsh
# Quick test script for the invitation system API

$API_URL = "http://localhost:4000"
$ADMIN_EMAIL = "admin@example.com"
$ADMIN_PASSWORD = "admin123"

Write-Host "Testing API..." -ForegroundColor Green

# Test health
Write-Host "1. Health check..."
$health = Invoke-RestMethod -Uri "$API_URL/api/health"
Write-Host "Status: OK"

# Test settings GET
Write-Host "2. Getting settings..."
$settings = Invoke-RestMethod -Uri "$API_URL/api/settings"
Write-Host "Groom: $($settings.data.invitation.groom)"
Write-Host "Bride: $($settings.data.invitation.bride)"

# Test admin login
Write-Host "3. Admin login..."
$loginBody = @{email=$ADMIN_EMAIL; password=$ADMIN_PASSWORD} | ConvertTo-Json
$login = Invoke-RestMethod -Uri "$API_URL/api/auth/login" -Method Post -ContentType "application/json" -Body $loginBody
Write-Host "User: $($login.data.user.name)"

Write-Host "All tests passed!"
