@echo off
echo Vercel CLI kuruluyor...
npm install -g vercel

echo.
echo Vercel'e login olun...
vercel login

echo.
echo Deploy basliyor...
vercel --prod

echo.
echo Tamamlandi!
pause
