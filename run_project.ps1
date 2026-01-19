# Start Backend
Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process -FilePath "uvicorn" -ArgumentList "main:app --reload" -WorkingDirectory ".\backend" -NoNewWindow

# Start Frontend
Write-Host "Starting Frontend..." -ForegroundColor Green
Start-Process -FilePath "npm.cmd" -ArgumentList "run dev" -WorkingDirectory ".\frontend" -NoNewWindow

Write-Host "System is running. backend: http://localhost:8000, frontend: http://localhost:5173" -ForegroundColor Cyan
