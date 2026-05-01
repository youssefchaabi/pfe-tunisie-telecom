@echo off
echo ========================================
echo   Visualisation Base de Donnees MongoDB
echo   PFE - Tunisie Telecom
echo ========================================
echo.
echo Connexion a MongoDB...
echo.
echo Commandes utiles:
echo   show dbs              - Lister toutes les bases
echo   use pfe_db            - Utiliser la base pfe_db
echo   show collections      - Lister les collections
echo   db.users.find()       - Voir tous les utilisateurs
echo   db.users.find().pretty() - Affichage formate
echo   exit                  - Quitter
echo.
echo ========================================
echo.

mongo mongodb://localhost:27017/pfe_db
