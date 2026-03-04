@echo off
echo ========================================
echo FINGOOS - ngrok Setup
echo ========================================
echo.
echo This will configure ngrok with your authtoken.
echo.
echo First, get your authtoken:
echo 1. Go to: https://dashboard.ngrok.com/get-started/your-authtoken
echo 2. Copy your authtoken
echo 3. Paste it below when prompted
echo.
echo ========================================
echo.

set /p TOKEN="Enter your ngrok authtoken: "

echo.
echo Configuring ngrok...
ngrok config add-authtoken %TOKEN%

echo.
echo ========================================
echo ngrok configured successfully!
echo You can now run START_NGROK_BACKEND.bat and START_NGROK_FRONTEND.bat
echo ========================================
echo.

pause
