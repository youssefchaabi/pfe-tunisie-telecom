@echo off
echo ========================================
echo Demarrage du serveur Python Flask
echo ========================================
echo.

REM Verifier si Python est installe
python --version >nul 2>&1
if errorlevel 1 (
    echo ERREUR: Python n'est pas installe ou n'est pas dans le PATH
    echo Veuillez installer Python depuis https://www.python.org/
    pause
    exit /b 1
)

echo Python detecte!
echo.

REM Installer les dependances si necessaire
if not exist "venv" (
    echo Creation de l'environnement virtuel...
    python -m venv venv
    echo.
)

echo Activation de l'environnement virtuel...
call venv\Scripts\activate.bat
echo.

echo Installation des dependances...
pip install -r requirements.txt
echo.

echo Demarrage du serveur Flask...
echo Le serveur sera accessible sur http://localhost:5000
echo.
python app.py

pause
