"""
Script de test pour l'API de prédiction churn
Permet de tester l'API sans utiliser le frontend
"""

import requests
import json

# URL de l'API
API_URL = "http://localhost:5000/api"

def test_health():
    """Test du endpoint health"""
    print("\n" + "="*50)
    print("TEST 1: Health Check")
    print("="*50)
    
    try:
        response = requests.get(f"{API_URL}/health")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def test_prediction(data, description):
    """Test d'une prédiction"""
    print("\n" + "="*50)
    print(f"TEST: {description}")
    print("="*50)
    print(f"Données envoyées: {json.dumps(data, indent=2)}")
    
    try:
        response = requests.post(
            f"{API_URL}/predict-churn",
            json=data,
            headers={"Content-Type": "application/json"}
        )
        
        print(f"\nStatus Code: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print("\n✅ RÉSULTAT DE LA PRÉDICTION:")
            print(f"  Statut: {result['statut']}")
            print(f"  Probabilité de churn: {result['proba_churn']}%")
            print(f"  Probabilité de non-churn: {result['proba_non_churn']}%")
            print(f"  Niveau de risque: {result['risque']}")
            print(f"  Interprétation: {result['interpretation']}")
            return True
        else:
            print(f"❌ Erreur: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def main():
    print("\n" + "🧪 TEST DE L'API DE PRÉDICTION CHURN ".center(50, "="))
    
    # Test 1: Health check
    if not test_health():
        print("\n❌ Le serveur n'est pas accessible. Assurez-vous qu'il est démarré.")
        return
    
    # Test 2: Client à risque élevé
    test_prediction(
        {
            "nb_reclamation": 5,
            "note_satisfaction": 2,
            "segment_client": 0,
            "detail_service": 0,
            "type_service": 0,
            "nb_appels": 20,
            "etat_civil": 0
        },
        "Client à Risque ÉLEVÉ"
    )
    
    # Test 3: Client à risque faible
    test_prediction(
        {
            "nb_reclamation": 0,
            "note_satisfaction": 9,
            "segment_client": 2,
            "detail_service": 0,
            "type_service": 2,
            "nb_appels": 2,
            "etat_civil": 1
        },
        "Client à Risque FAIBLE"
    )
    
    # Test 4: Client à risque moyen
    test_prediction(
        {
            "nb_reclamation": 2,
            "note_satisfaction": 5,
            "segment_client": 1,
            "detail_service": 2,
            "type_service": 1,
            "nb_appels": 10,
            "etat_civil": 1
        },
        "Client à Risque MOYEN"
    )
    
    print("\n" + "="*50)
    print("✅ Tests terminés!")
    print("="*50 + "\n")

if __name__ == "__main__":
    main()
