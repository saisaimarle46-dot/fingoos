@echo off
echo ========================================
echo FINGOOS - Starting Frontend Server
echo ========================================
echo.

cd frontend

echo Installing dependencies (first time only)...
call npm install

echo.
echo Starting React development server...
echo Frontend will open automatically at: http://localhost:3000
echo.
echo Keep this window open!
echo ========================================

call npm start

pause
