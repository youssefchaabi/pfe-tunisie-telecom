@echo off
echo ========================================
echo REDEMARRAGE FRONTEND TUNISIE TELECOM
echo ========================================
echo.

echo [1/3] Suppression du cache Angular...
rmdir /s /q frontend\.angular 2>nul
rmdir /s /q frontend\node_modules\.cache 2>nul
echo Cache supprime!
echo.

echo [2/3] Navigation vers le dossier frontend...
cd frontend
echo.

echo [3/3] Demarrage du serveur Angular...
echo.
echo ========================================
echo Le serveur va demarrer sur http://localhost:4200
echo ========================================
echo.

ng serve

pause
