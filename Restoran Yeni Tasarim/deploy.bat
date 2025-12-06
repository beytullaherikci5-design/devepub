@echo off
echo Degisiklikler GitHub'a yukleniyor...

git add .
git commit -m "Fix: Vercel 404 hatasi duzeltildi - API routes ve CORS yapilandi"
git push origin main

echo.
echo Tamamlandi! Vercel otomatik olarak yeniden deploy edecek.
echo 1-2 dakika bekleyin ve siteyi kontrol edin.
pause
