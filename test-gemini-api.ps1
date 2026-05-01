# Script de Test pour l'API Gemini
# Utilisation: .\test-gemini-api.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Test de l'API Gemini" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier que le backend est en cours d'exécution
Write-Host "1. Vérification du backend..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/api/chatbot/test-api-key" -Method Get -ErrorAction Stop
    Write-Host "✅ Backend est en cours d'exécution" -ForegroundColor Green
    Write-Host ""
    
    # Afficher la réponse du test API
    Write-Host "2. Résultat du test de clé API:" -ForegroundColor Yellow
    $result = $response.Content | ConvertFrom-Json
    Write-Host ($result | ConvertTo-Json -Depth 10) -ForegroundColor Cyan
    Write-Host ""
    
    # Vérifier le statut
    if ($result.status -eq "SUCCESS") {
        Write-Host "✅ Clé API Gemini est VALIDE!" -ForegroundColor Green
        Write-Host "Vous pouvez maintenant utiliser le chatbot." -ForegroundColor Green
    } else {
        Write-Host "❌ Clé API Gemini est INVALIDE" -ForegroundColor Red
        Write-Host "Message: $($result.message)" -ForegroundColor Red
        Write-Host ""
        Write-Host "Solutions:" -ForegroundColor Yellow
        Write-Host "1. Générez une nouvelle clé sur: https://aistudio.google.com/app/apikey" -ForegroundColor Yellow
        Write-Host "2. Mettez à jour application.yml avec la nouvelle clé" -ForegroundColor Yellow
        Write-Host "3. Redémarrez le backend" -ForegroundColor Yellow
        Write-Host "4. Ou activez le mode mock dans application.yml" -ForegroundColor Yellow
    }
    
} catch {
    Write-Host "❌ Erreur: Le backend n'est pas accessible" -ForegroundColor Red
    Write-Host "Assurez-vous que le backend est en cours d'exécution sur le port 8080" -ForegroundColor Red
    Write-Host ""
    Write-Host "Pour démarrer le backend:" -ForegroundColor Yellow
    Write-Host "cd backend" -ForegroundColor Yellow
    Write-Host ".\start-backend.bat" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Test terminé" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
