@echo off
echo ========================================
echo FINGOOS - Creating Public URL for Backend
echo ========================================
echo.
echo Make sure backend is running first!
echo (Run START_BACKEND.bat in another window)
echo.
echo Creating ngrok tunnel for port 5000...
echo.
echo COPY THE HTTPS URL THAT APPEARS BELOW!
echo You'll need it to update the frontend.
echo.
echo Keep this window open!
echo ========================================
echo.

ngrok http 5000

pause
