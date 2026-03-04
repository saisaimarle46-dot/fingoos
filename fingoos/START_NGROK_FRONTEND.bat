@echo off
echo ========================================
echo FINGOOS - Creating Public URL for Frontend
echo ========================================
echo.
echo Make sure frontend is running first!
echo (Run START_FRONTEND.bat in another window)
echo.
echo Creating ngrok tunnel for port 3000...
echo.
echo COPY THE HTTPS URL THAT APPEARS BELOW!
echo This is your PUBLIC URL to share!
echo.
echo Keep this window open!
echo ========================================
echo.

ngrok http 3000

pause
