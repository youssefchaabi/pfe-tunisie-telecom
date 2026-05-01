# 🐍 Backend Python - Prédiction Churn

## 📋 Prérequis

- Python 3.8 ou supérieur
- pip (gestionnaire de paquets Python)

## 📦 Installation

### 1. Placer les modèles

Copiez vos deux fichiers de modèles dans ce dossier `backend-python/` :
- `anaconda_projects_5922d7eb-0a2d-46e7-820e-12c68bd7c3f9_xgboost_model (1).pkl`
- `anaconda_projects_5922d7eb-0a2d-46e7-820e-12c68bd7c3f9_features.pkl`

### 2. Démarrer le serveur

#### Option A: Avec le script automatique (Windows)
```bash
start-python-server.bat
```

#### Option B: Manuellement
```bash
# Créer un environnement virtuel
python -m venv venv

# Activer l'environnement virtuel
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Démarrer le serveur
python app.py
```

## 🚀 Utilisation

Le serveur Flask sera accessible sur : **http://localhost:5000**

### Endpoints disponibles

#### 1. Health Check
```
GET /api/health
```
Vérifie que le serveur et le modèle sont chargés.

#### 2. Prédiction Churn
```
POST /api/predict-churn
Content-Type: application/json

{
  "nb_reclamation": 2,
  "note_satisfaction": 3,
  "segment_client": 1,
  "detail_service": 0,
  "type_service": 1,
  "nb_appels": 15,
  "etat_civil": 0
}
```

**Réponse:**
```json
{
  "success": true,
  "prediction": 1,
  "statut": "Client churn",
  "proba_churn": 75.50,
  "proba_non_churn": 24.50,
  "risque": "élevé",
  "couleur": "danger",
  "interpretation": "Risque de churn élevé"
}
```

## 📊 Paramètres du modèle

| Paramètre | Type | Description | Valeurs possibles |
|-----------|------|-------------|-------------------|
| nb_reclamation | int | Nombre de réclamations | 0 à N |
| note_satisfaction | int | Note de satisfaction | 1 à 10 |
| segment_client | int | Segment du client | 0: Particulier, 1: Professionnel, 2: Entreprise |
| detail_service | int | Type de service | 0: Internet, 1: Fixe, 2: Mobile, 3: TV |
| type_service | int | Niveau de service | 0: Basique, 1: Standard, 2: Premium |
| nb_appels | int | Nombre d'appels support | 0 à N |
| etat_civil | int | État civil | 0: Célibataire, 1: Marié, 2: Divorcé, 3: Veuf |

## 🔧 Dépannage

### Erreur: Python n'est pas reconnu
- Installer Python depuis https://www.python.org/
- Cocher "Add Python to PATH" lors de l'installation

### Erreur: Modèle non trouvé
- Vérifier que les fichiers .pkl sont dans le dossier `backend-python/`
- Vérifier les noms des fichiers

### Erreur: Port 5000 déjà utilisé
- Modifier le port dans `app.py` ligne: `app.run(debug=True, host='0.0.0.0', port=5000)`

## 📝 Notes

- Le serveur doit être démarré AVANT d'utiliser la fonctionnalité de prédiction dans l'application Angular
- Les logs s'affichent dans la console
- Le mode debug est activé pour le développement
