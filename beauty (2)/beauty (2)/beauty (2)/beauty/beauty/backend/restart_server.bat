@echo off
title Restarting Django Server
color 0A
echo ============================================================
echo   RESTARTING AURAA SALON BACKEND SERVER
echo ============================================================
echo.
echo Press Ctrl+C in the previous server window to stop it first!
echo Then press any key here to start the new server...
pause > nul
echo.
echo Starting Django server on http://localhost:8000
echo.
python manage.py runserver 0.0.0.0:8000
pause

