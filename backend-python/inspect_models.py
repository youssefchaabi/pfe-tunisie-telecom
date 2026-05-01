"""
Script pour inspecter le contenu des fichiers .pkl
"""

import joblib
import os

print("="*60)
print("INSPECTION DES MODÈLES")
print("="*60)

# Fichiers à inspecter
model_file = "anaconda_projects_5922d7eb-0a2d-46e7-820e-12c68bd7c3f9_xgboost_model (1).pkl"
features_file = "anaconda_projects_5922d7eb-0a2d-46e7-820e-12c68bd7c3f9_features.pkl"

# 1. Inspecter le modèle
print("\n1. MODÈLE XGBOOST")
print("-"*60)
if os.path.exists(model_file):
    try:
        model = joblib.load(model_file)
        print(f"✅ Modèle chargé avec succès")
        print(f"Type: {type(model)}")
        print(f"Nombre de classes: {model.n_classes_}")
        print(f"Nombre de features attendues: {model.n_features_in_}")
        
        # Afficher les paramètres du modèle
        print("\nParamètres du modèle:")
        params = model.get_params()
        for key, value in list(params.items())[:10]:  # Afficher les 10 premiers
            print(f"  {key}: {value}")
        print(f"  ... ({len(params)} paramètres au total)")
        
    except Exception as e:
        print(f"❌ Erreur: {e}")
else:
    print(f"❌ Fichier non trouvé: {model_file}")

# 2. Inspecter les features
print("\n2. FEATURES")
print("-"*60)
if os.path.exists(features_file):
    try:
        features = joblib.load(features_file)
        print(f"✅ Features chargées avec succès")
        print(f"Type: {type(features)}")
        
        if isinstance(features, list):
            print(f"Nombre de features: {len(features)}")
            print("\nListe des features:")
            for i, feature in enumerate(features, 1):
                print(f"  {i}. {feature}")
        else:
            print(f"Contenu: {features}")
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
else:
    print(f"❌ Fichier non trouvé: {features_file}")

# 3. Test de prédiction
print("\n3. TEST DE PRÉDICTION")
print("-"*60)
if os.path.exists(model_file):
    try:
        import pandas as pd
        
        # Données de test
        test_data = pd.DataFrame([{
            "nb_reclamation": 2,
            "note_satisfaction": 5,
            "segment_client": 0,
            "detail_service": 0,
            "type_service": 1,
            "nb_appels": 10,
            "etat_civil": 1
        }])
        
        print("Données de test:")
        print(test_data)
        
        # Prédiction
        prediction = model.predict(test_data)[0]
        proba = model.predict_proba(test_data)[0]
        
        print(f"\n✅ Prédiction: {prediction}")
        print(f"Probabilité classe 0 (non-churn): {proba[0]*100:.2f}%")
        print(f"Probabilité classe 1 (churn): {proba[1]*100:.2f}%")
        
    except Exception as e:
        print(f"❌ Erreur lors du test: {e}")

print("\n" + "="*60)
print("FIN DE L'INSPECTION")
print("="*60)
