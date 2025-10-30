@echo off
title AURAA SALON - Backend Server
color 0A
echo ============================================================
echo   AURAA SALON - BACKEND SERVER
echo ============================================================
echo.
cd backend
echo Starting Django server on http://localhost:8000
echo.
python manage.py runserver 0.0.0.0:8000
pause

