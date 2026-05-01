#!/bin/bash

# Script de Test pour l'API Gemini
# Utilisation: bash test-gemini-api.sh

echo "========================================"
echo "Test de l'API Gemini"
echo "========================================"
echo ""

# Vérifier que le backend est en cours d'exécution
echo "1. Vérification du backend..."
if curl -s http://localhost:8080/api/chatbot/test-api-key > /dev/null 2>&1; then
    echo "✅ Backend est en cours d'exécution"
    echo ""
    
    # Afficher la réponse du test API
    echo "2. Résultat du test de clé API:"
    response=$(curl -s http://localhost:8080/api/chatbot/test-api-key)
    echo "$response" | jq '.' 2>/dev/null || echo "$response"
    echo ""
    
    # Vérifier le statut
    status=$(echo "$response" | jq -r '.status' 2>/dev/null)
    if [ "$status" = "SUCCESS" ]; then
        echo "✅ Clé API Gemini est VALIDE!"
        echo "Vous pouvez maintenant utiliser le chatbot."
    else
        echo "❌ Clé API Gemini est INVALIDE"
        message=$(echo "$response" | jq -r '.message' 2>/dev/null)
        echo "Message: $message"
        echo ""
        echo "Solutions:"
        echo "1. Générez une nouvelle clé sur: https://aistudio.google.com/app/apikey"
        echo "2. Mettez à jour application.yml avec la nouvelle clé"
        echo "3. Redémarrez le backend"
        echo "4. Ou activez le mode mock dans application.yml"
    fi
else
    echo "❌ Erreur: Le backend n'est pas accessible"
    echo "Assurez-vous que le backend est en cours d'exécution sur le port 8080"
    echo ""
    echo "Pour démarrer le backend:"
    echo "cd backend"
    echo "./start-backend.sh"
fi

echo ""
echo "========================================"
echo "Test terminé"
echo "========================================"
