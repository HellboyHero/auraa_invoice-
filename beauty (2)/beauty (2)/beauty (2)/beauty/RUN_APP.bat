@echo off
echo ================================================================
echo   AURAA SALON - INVOICE APPLICATION  
echo ================================================================
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver 0.0.0.0:8000"
timeout /t 5 /nobreak > nul
echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"
echo.
echo ================================================================
echo   WAIT 30-40 SECONDS
echo   Then open: http://localhost:3000
echo ================================================================
echo.
pause

