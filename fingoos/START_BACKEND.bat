@echo off
echo ========================================
echo FINGOOS - Starting Backend Server
echo ========================================
echo.

cd backend

echo Installing dependencies...
pip install -r requirements.txt

echo.
echo Starting Flask server on port 5000...
echo Backend will be available at: http://localhost:5000
echo.
echo Keep this window open!
echo ========================================

python app.py

pause
