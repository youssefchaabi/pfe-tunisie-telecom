# 🚀 Guide de Démarrage - Serveur Python (Churn Prediction)

## ✅ État Actuel

Le formulaire **Churn Prediction** fonctionne parfaitement! 
Le design est professionnel et tous les champs sont bien configurés.

**Il faut juste démarrer le serveur Python backend.**

---

## 📋 Prérequis

- ✅ Python installé (version 3.8 ou supérieure)
- ✅ Fichiers backend-python présents
- ✅ Modèles ML (.pkl) présents

---

## 🎯 Démarrage Rapide

### Option 1: Script Automatique (Recommandé)

1. **Ouvrir un NOUVEAU terminal** (PowerShell ou CMD)
2. **Naviguer vers le dossier:**
   ```bash
   cd backend-python
   ```
3. **Exécuter le script:**
   ```bash
   start-python-server.bat
   ```

### Option 2: Commande Unique

```bash
cd backend-python && start-python-server.bat
```

---

## 🔄 Ce que fait le script

1. ✅ Vérifie que Python est installé
2. ✅ Crée un environnement virtuel Python (`venv`)
3. ✅ Active l'environnement virtuel
4. ✅ Installe les dépendances:
   - Flask (serveur web)
   - Flask-CORS (autoriser Angular)
   - pandas (manipulation données)
   - scikit-learn (ML)
   - xgboost (modèle ML)
   - joblib (charger modèles)
5. ✅ Charge les modèles ML (.pkl)
6. ✅ Démarre le serveur sur `http://localhost:5000`

---

## ✅ Vérification

Une fois le serveur démarré, vous verrez:

```
🚀 Démarrage du serveur Flask sur http://localhost:5000
✅ Modèle XGBoost chargé avec succès
 * Running on http://0.0.0.0:5000
```

---

## 🧪 Test du Serveur

### Test 1: Health Check

Ouvrir dans le navigateur:
```
http://localhost:5000/api/health
```

Résultat attendu:
```json
{
  "status": "ok",
  "model_loaded": true
}
```

### Test 2: Prédiction depuis l'interface

1. Aller sur `http://localhost:4200/admin/churn-prediction`
2. Remplir le formulaire
3. Cliquer sur **"Analyser"**
4. Voir les résultats s'afficher!

---

## 📊 Exemple de Prédiction

**Données d'entrée:**
- Réclamations: 4
- Satisfaction: 2
- Segment: Prépayé
- Type service: Mobile
- Détail service: Fibre
- Nombre d'appels: 6
- État civil: Divorcé(e)

**Résultat attendu:**
- Statut: Client churn / Client non churn
- Probabilité de churn: XX%
- Probabilité de fidélité: XX%
- Risque: élevé / moyen / faible
- Recommandations d'actions

---

## 🎨 Design Professionnel

Le formulaire affiche maintenant:

✅ **Formulaire (gauche):**
- Champs Material Design
- Icônes pour chaque champ
- Validation en temps réel
- Boutons stylisés (Analyser / Réinitialiser)

✅ **Résultats (droite):**
- Carte de statut avec couleur (rouge/orange/vert)
- Barres de progression pour les probabilités
- Recommandations avec icônes
- Design responsive

---

## ❌ Dépannage

### Erreur: "Python n'est pas installé"

**Solution:** Installer Python depuis https://www.python.org/

### Erreur: "pip n'est pas reconnu"

**Solution:** Réinstaller Python en cochant "Add to PATH"

### Erreur: "Port 5000 déjà utilisé"

**Solution:** 
1. Trouver le processus: `netstat -ano | findstr :5000`
2. Tuer le processus: `taskkill /PID <PID> /F`

### Erreur: "Modèle non trouvé"

**Solution:** Vérifier que les fichiers .pkl sont dans `backend-python/`

---

## 🎉 Résultat Final

Une fois le serveur Python démarré:

1. ✅ Frontend Angular: `http://localhost:4200`
2. ✅ Backend Java: `http://localhost:8080`
3. ✅ Backend Python: `http://localhost:5000`

**Le bouton "Analyser" fonctionnera et affichera les prédictions!**

---

## 📝 Notes

- Le serveur Python doit rester actif pendant l'utilisation
- Ne fermez pas le terminal du serveur Python
- Pour arrêter: `Ctrl + C` dans le terminal Python

---

**Bon travail! Le système est maintenant complet et professionnel! 🎉**
