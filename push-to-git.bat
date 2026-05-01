@echo off
echo ========================================
echo PUSH VERS GITHUB - PFE TUNISIE TELECOM
echo ========================================
echo.

echo [ATTENTION] Assurez-vous d'avoir cree votre repo sur GitHub!
echo.
echo Quelle option voulez-vous?
echo 1. MONOREPO (tout ensemble - RECOMMANDE)
echo 2. MULTI-REPOS (3 repos separes)
echo.
set /p choice="Votre choix (1 ou 2): "

if "%choice%"=="1" goto monorepo
if "%choice%"=="2" goto multirepos
echo Choix invalide!
pause
exit

:monorepo
echo.
echo ========================================
echo OPTION 1: MONOREPO
echo ========================================
echo.
set /p username="Entrez votre username GitHub: "
set /p reponame="Entrez le nom du repo (ex: pfe-tunisie-telecom): "
echo.

echo [1/7] Initialisation Git...
git init

echo [2/7] Configuration utilisateur...
git config user.name "Maryem Chaabi"
git config user.email "youssef.chaabi@esprit.tn"

echo [3/7] Ajout des fichiers...
git add .

echo [4/7] Premier commit...
git commit -m "Initial commit - PFE Tunisie Telecom - Systeme de prediction churn"

echo [5/7] Creation branche main...
git branch -M main

echo [6/7] Ajout remote...
git remote add origin https://github.com/%username%/%reponame%.git

echo [7/7] Push vers GitHub...
git push -u origin main

echo.
echo ========================================
echo TERMINE! Votre code est sur GitHub!
echo ========================================
echo URL: https://github.com/%username%/%reponame%
echo.
pause
exit

:multirepos
echo.
echo ========================================
echo OPTION 2: MULTI-REPOS
echo ========================================
echo.
set /p username="Entrez votre username GitHub: "
echo.

echo [FRONTEND]
set /p repo_front="Nom du repo frontend (ex: pfe-frontend): "
cd frontend
git init
git add .
git commit -m "Initial commit - Frontend Angular"
git branch -M main
git remote add origin https://github.com/%username%/%repo_front%.git
git push -u origin main
cd ..
echo Frontend pousse!
echo.

echo [BACKEND JAVA]
set /p repo_back="Nom du repo backend Java (ex: pfe-backend-java): "
cd backend
git init
git add .
git commit -m "Initial commit - Backend Spring Boot"
git branch -M main
git remote add origin https://github.com/%username%/%repo_back%.git
git push -u origin main
cd ..
echo Backend Java pousse!
echo.

echo [BACKEND PYTHON]
set /p repo_python="Nom du repo backend Python (ex: pfe-backend-python): "
cd backend-python
git init
git add .
git commit -m "Initial commit - Backend Python Flask"
git branch -M main
git remote add origin https://github.com/%username%/%repo_python%.git
git push -u origin main
cd ..
echo Backend Python pousse!
echo.

echo ========================================
echo TERMINE! Tous les repos sont sur GitHub!
echo ========================================
echo Frontend: https://github.com/%username%/%repo_front%
echo Backend Java: https://github.com/%username%/%repo_back%
echo Backend Python: https://github.com/%username%/%repo_python%
echo.
pause
