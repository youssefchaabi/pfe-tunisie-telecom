from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os

app = Flask(__name__)
CORS(app)  # Permettre les requêtes depuis Angular

# Charger les modèles au démarrage
MODEL_PATH = "anaconda_projects_5922d7eb-0a2d-46e7-820e-12c68bd7c3f9_xgboost_model (1).pkl"
FEATURES_PATH = "anaconda_projects_5922d7eb-0a2d-46e7-820e-12c68bd7c3f9_features.pkl"

try:
    model = joblib.load(MODEL_PATH)
    print("✅ Modèle XGBoost chargé avec succès")
except Exception as e:
    print(f"❌ Erreur lors du chargement du modèle: {e}")
    model = None

@app.route('/api/predict-churn', methods=['POST'])
def predict_churn():
    try:
        # Récupérer les données du formulaire
        data = request.json
        
        # Créer un DataFrame avec les données
        input_data = pd.DataFrame([{
            "nb_reclamation": int(data.get("nb_reclamation", 0)),
            "note_satisfaction": int(data.get("note_satisfaction", 0)),
            "segment_client": int(data.get("segment_client", 0)),
            "detail_service": int(data.get("detail_service", 0)),
            "type_service": int(data.get("type_service", 0)),
            "nb_appels": int(data.get("nb_appels", 0)),
            "etat_civil": int(data.get("etat_civil", 0))
        }])
        
        # Faire la prédiction
        prediction = model.predict(input_data)[0]
        
        # Obtenir les probabilités
        proba = model.predict_proba(input_data)[0]
        proba_non_churn = float(proba[0] * 100)
        proba_churn = float(proba[1] * 100)
        
        # Déterminer le statut
        statut = "Client churn" if prediction == 1 else "Client non churn"
        
        # Déterminer le niveau de risque
        if proba_churn >= 70:
            risque = "élevé"
            couleur = "danger"
        elif proba_churn >= 40:
            risque = "moyen"
            couleur = "warning"
        else:
            risque = "faible"
            couleur = "success"
        
        # Retourner le résultat
        return jsonify({
            "success": True,
            "prediction": int(prediction),
            "statut": statut,
            "proba_churn": round(proba_churn, 2),
            "proba_non_churn": round(proba_non_churn, 2),
            "risque": risque,
            "couleur": couleur,
            "interpretation": f"Risque de churn {risque}"
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        "status": "ok",
        "model_loaded": model is not None
    })

if __name__ == '__main__':
    print("🚀 Démarrage du serveur Flask sur http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
