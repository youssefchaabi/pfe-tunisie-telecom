# Guide de Démarrage - Backend PFE Tunisie Télécom

## 🚀 Démarrage Rapide

### Option 1 - Script automatique (RECOMMANDÉ)

**Windows (CMD ou PowerShell):**
```bash
cd backend
start-backend.bat
```

**Windows (Git Bash):**
```bash
cd backend
./start-backend.sh
```

### Option 2 - Commande Maven directe

**Windows PowerShell:**
```powershell
cd backend
$env:JAVA_HOME="C:\Program Files\Java\jdk-17"
.\mvnw.cmd spring-boot:run
```

**Windows CMD:**
```cmd
cd backend
set JAVA_HOME=C:\Program Files\Java\jdk-17
mvnw.cmd spring-boot:run
```

**Git Bash:**
```bash
cd backend
export JAVA_HOME="/c/Program Files/Java/jdk-17"
./mvnw spring-boot:run
```

## ✅ Vérifications avant démarrage

1. **Java 17+ installé:**
   ```bash
   java -version
   ```

2. **MongoDB en cours d'exécution:**
   ```bash
   # Vérifier le service
   Get-Service MongoDB
   
   # Ou tester la connexion
   Test-NetConnection localhost -Port 27017
   ```

## 🔧 Configuration JAVA_HOME Permanente (Optionnel)

Pour ne plus avoir à configurer JAVA_HOME à chaque fois:

1. Ouvrir les **Variables d'environnement système**
2. Créer une nouvelle variable système:
   - Nom: `JAVA_HOME`
   - Valeur: `C:\Program Files\Java\jdk-17`
3. Ajouter à la variable `Path`: `%JAVA_HOME%\bin`
4. Redémarrer le terminal

Après cela, vous pourrez utiliser directement:
```bash
cd backend
mvnw spring-boot:run
```

## 📝 URLs de l'application

- **API Backend:** http://localhost:8080/api
- **Swagger (si activé):** http://localhost:8080/api/swagger-ui.html
- **MongoDB:** mongodb://localhost:27017/pfe_db

## 🐛 Résolution de problèmes

### Erreur: JAVA_HOME not found
**Solution:** Utilisez le script `start-backend.bat` ou configurez JAVA_HOME manuellement

### Erreur: MongoDB connection refused
**Solution:** Démarrez MongoDB avec `mongod` ou le service Windows

### Port 8080 déjà utilisé
**Solution:** Modifiez le port dans `src/main/resources/application.yml`
