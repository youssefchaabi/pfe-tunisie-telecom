@echo off
echo ========================================
echo   Backend PFE - Tunisie Telecom
echo ========================================
echo.

set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%

echo Configuration JAVA_HOME: %JAVA_HOME%
echo.
echo Demarrage du backend Spring Boot...
echo.

mvnw.cmd spring-boot:run
