# Script de configuration JAVA_HOME pour PowerShell
# Exécutez ce script une fois pour configurer JAVA_HOME dans votre session

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Configuration JAVA_HOME" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$javaPath = "C:\Program Files\Java\jdk-17"

if (Test-Path $javaPath) {
    $env:JAVA_HOME = $javaPath
    $env:Path = "$javaPath\bin;$env:Path"
    
    Write-Host "✅ JAVA_HOME configuré: $javaPath" -ForegroundColor Green
    Write-Host ""
    
    # Vérifier Java
    Write-Host "Vérification de Java:" -ForegroundColor Yellow
    java -version
    
    Write-Host ""
    Write-Host "✅ Configuration réussie!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Vous pouvez maintenant utiliser:" -ForegroundColor Cyan
    Write-Host "  .\mvnw.cmd spring-boot:run" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "❌ Erreur: Java non trouvé à $javaPath" -ForegroundColor Red
    Write-Host ""
    Write-Host "Veuillez installer Java 17 ou modifier le chemin dans ce script." -ForegroundColor Yellow
}
