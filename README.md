# 🚀 PFE - Système de Prédiction Churn - Tunisie Télécom

## 📋 Description

Application web complète pour la prédiction du churn des clients avec tableau de bord Power BI intégré.

**Projet de Fin d'Études (PFE) - 2026**

---

## 🏗️ Architecture

```
pfe-tunisie-telecom/
├── frontend/          # Angular 18 + Material Design
├── backend/           # Spring Boot + MongoDB + JWT
├── backend-python/    # Flask + XGBoost (ML)
└── README.md
```

---

## 🛠️ Technologies

### Frontend
- **Framework**: Angular 18
- **UI**: Material Design, Tailwind CSS
- **Authentification**: JWT
- **Visualisation**: Power BI Embedded

### Backend Java
- **Framework**: Spring Boot 3.x
- **Base de données**: MongoDB
- **Sécurité**: Spring Security + JWT
- **Email**: JavaMailSender (Mailtrap)

### Backend Python
- **Framework**: Flask
- **ML**: XGBoost, Scikit-learn
- **API**: RESTful

---

## 📦 Installation

### Prérequis
- Node.js 18+
- Java 17+
- Python 3.8+
- MongoDB 6+
- Maven 3.8+

### 1. Cloner le projet
```bash
git clone https://github.com/VOTRE_USERNAME/pfe-tunisie-telecom.git
cd pfe-tunisie-telecom
```

### 2. Backend Java (Spring Boot)
```bash
cd backend
# Configurer application.yml avec vos paramètres MongoDB
mvn clean install
mvn spring-boot:run
```
**Port**: 8080

### 3. Backend Python (Flask)
```bash
cd backend-python
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
**Port**: 5000

### 4. Frontend (Angular)
```bash
cd frontend
npm install
ng serve
```
**Port**: 4200

---

## 🚀 Démarrage Rapide

### Windows
```bash
# Backend Java
cd backend
start-backend.bat

# Backend Python
cd backend-python
start-python-server.bat

# Frontend
cd frontend
ng serve
```

### Linux/Mac
```bash
# Backend Java
cd backend
./start-backend.sh

# Backend Python
cd backend-python
python app.py

# Frontend
cd frontend
ng serve
```

---

## 🔑 Configuration

### Backend Java - `application.yml`
```yaml
spring:
  data:
    mongodb:
      uri: mongodb://localhost:27017/pfe_db
      
jwt:
  secret: VOTRE_SECRET_KEY
  expiration: 86400000

app:
  mail:
    host: sandbox.smtp.mailtrap.io
    port: 2525
    username: VOTRE_USERNAME
    password: VOTRE_PASSWORD
```

### Backend Python - `.env`
```env
FLASK_ENV=development
MODEL_PATH=./models/
```

---

## 📱 Fonctionnalités

### ✅ Authentification
- Inscription / Connexion
- JWT Token
- Mot de passe oublié (Email)
- Gestion de profil

### ✅ Dashboard Admin
- Tableau de bord Power BI
- Prédiction Churn (ML)
- Statistiques en temps réel

### ✅ Prédiction Churn
- Modèle XGBoost
- 7 paramètres d'entrée
- Probabilité de churn
- Recommandations automatiques

---

## 🧪 Tests

### Backend Java
```bash
cd backend
mvn test
```

### Backend Python
```bash
cd backend-python
python test_api.py
```

### Frontend
```bash
cd frontend
ng test
```

---

## 📊 API Endpoints

### Backend Java (Port 8080)
```
POST   /api/auth/register          - Inscription
POST   /api/auth/login             - Connexion
POST   /api/auth/forgot-password   - Mot de passe oublié
POST   /api/auth/reset-password    - Réinitialiser mot de passe
GET    /api/users/me               - Profil utilisateur
PUT    /api/users/me               - Modifier profil
```

### Backend Python (Port 5000)
```
POST   /predict                    - Prédiction churn
GET    /health                     - Health check
```

---

## 👥 Auteurs

**Étudiant**: [Votre Nom]  
**Encadrant**: [Nom Encadrant]  
**Établissement**: [Votre École/Université]  
**Année**: 2026

---

## 📄 Licence

Ce projet est réalisé dans le cadre d'un Projet de Fin d'Études (PFE).

---

## 🙏 Remerciements

- Tunisie Télécom
- [Votre École/Université]
- Encadrants et professeurs

---

## 📞 Contact

Pour toute question: [votre.email@example.com]
