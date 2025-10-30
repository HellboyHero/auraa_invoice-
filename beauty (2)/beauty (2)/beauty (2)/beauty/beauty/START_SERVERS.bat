@echo off
echo ============================================================
echo AURAA SALON INVOICE GENERATOR
echo ============================================================
echo.
echo Starting servers...

start "Backend Server" cmd /k "cd backend && .\venv\Scripts\activate && python manage.py runserver 0.0.0.0:8000"
timeout /t 3 /nobreak > nul
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================================
echo Servers Starting...
echo ============================================================
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000 or 3001
echo.
echo Press any key to close this window.
pause > nul

