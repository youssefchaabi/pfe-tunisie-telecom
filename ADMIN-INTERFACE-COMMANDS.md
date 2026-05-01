# Commandes - Interface d'Administration

## 🚀 Démarrage

### Développement

```bash
cd frontend
npm install
npm start
```

Accédez à `http://localhost:4200`

### Build Production

```bash
npm run build
```

Fichiers générés dans `dist/frontend/`

## 📦 Installation des Dépendances

```bash
# Installer toutes les dépendances
npm install

# Installer une dépendance spécifique
npm install nom-du-package

# Installer une dépendance de développement
npm install --save-dev nom-du-package

# Mettre à jour les dépendances
npm update
```

## 🧪 Tests

```bash
# Tests unitaires
npm run test

# Tests unitaires avec couverture
npm run test -- --code-coverage

# Tests E2E
npm run e2e

# Tests E2E headless
npm run e2e -- --headless
```

## 🔍 Linting et Formatage

```bash
# Linter le code
npm run lint

# Formater le code
npm run format

# Vérifier le formatage
npm run format:check
```

## 🏗️ Build

```bash
# Build développement
npm run build

# Build production
npm run build -- --configuration production

# Build avec source maps
npm run build -- --source-map

# Build avec stats
npm run build -- --stats-json
```

## 🔧 Serveur de Développement

```bash
# Démarrer le serveur
npm start

# Démarrer sur un port spécifique
ng serve --port 4201

# Démarrer avec host spécifique
ng serve --host 0.0.0.0

# Démarrer avec live reload désactivé
ng serve --live-reload=false

# Démarrer avec poll (pour les systèmes de fichiers lents)
ng serve --poll 2000
```

## 📝 Génération de Code

```bash
# Générer un composant
ng generate component shared/components/my-component

# Générer un service
ng generate service shared/services/my-service

# Générer une directive
ng generate directive shared/directives/my-directive

# Générer un pipe
ng generate pipe shared/pipes/my-pipe

# Générer un guard
ng generate guard shared/guards/my-guard

# Générer un interceptor
ng generate interceptor shared/interceptors/my-interceptor

# Générer un module
ng generate module shared/modules/my-module

# Générer un interface
ng generate interface shared/models/my-interface

# Générer un enum
ng generate enum shared/enums/my-enum

# Générer un class
ng generate class shared/classes/my-class
```

## 🧹 Nettoyage

```bash
# Supprimer le cache Angular
rm -rf .angular/cache

# Supprimer node_modules
rm -rf node_modules

# Supprimer package-lock.json
rm package-lock.json

# Supprimer dist
rm -rf dist

# Nettoyer complètement
rm -rf .angular/cache node_modules dist package-lock.json
```

## 📊 Analyse

```bash
# Analyser la taille du bundle
npm run build -- --stats-json
webpack-bundle-analyzer dist/frontend/stats.json

# Vérifier les dépendances
npm audit

# Corriger les vulnérabilités
npm audit fix

# Lister les dépendances
npm list

# Lister les dépendances globales
npm list -g
```

## 🔐 Sécurité

```bash
# Vérifier les vulnérabilités
npm audit

# Corriger les vulnérabilités
npm audit fix

# Corriger les vulnérabilités forcément
npm audit fix --force

# Vérifier les dépendances obsolètes
npm outdated
```

## 📚 Documentation

```bash
# Générer la documentation
npm run docs

# Servir la documentation
npm run docs:serve
```

## 🐛 Débogage

```bash
# Démarrer avec débogage
node --inspect-brk ./node_modules/@angular/cli/bin/ng serve

# Démarrer avec débogage sur un port spécifique
node --inspect-brk=9229 ./node_modules/@angular/cli/bin/ng serve
```

## 🚀 Déploiement

```bash
# Build production
npm run build -- --configuration production

# Servir statiquement
npx http-server dist/frontend

# Servir avec un port spécifique
npx http-server dist/frontend -p 8080

# Servir avec CORS
npx http-server dist/frontend --cors
```

## 🔄 Mise à Jour

```bash
# Mettre à jour Angular
ng update @angular/cli @angular/core

# Mettre à jour les dépendances
npm update

# Mettre à jour une dépendance spécifique
npm update nom-du-package

# Mettre à jour npm
npm install -g npm@latest

# Mettre à jour Node.js
# Télécharger depuis https://nodejs.org
```

## 📋 Vérification

```bash
# Vérifier la version d'Angular
ng version

# Vérifier la version de Node.js
node --version

# Vérifier la version de npm
npm --version

# Vérifier la configuration Angular
ng config

# Vérifier les dépendances
npm list
```

## 🎯 Commandes Personnalisées

Vous pouvez ajouter des commandes personnalisées dans `package.json`:

```json
{
  "scripts": {
    "start": "ng serve",
    "build": "ng build",
    "test": "ng test",
    "lint": "ng lint",
    "e2e": "ng e2e",
    "format": "prettier --write \"src/**/*.{ts,html,scss}\"",
    "format:check": "prettier --check \"src/**/*.{ts,html,scss}\"",
    "docs": "compodoc -p tsconfig.json -d docs",
    "docs:serve": "compodoc -p tsconfig.json -s"
  }
}
```

## 🔗 Ressources

- [Angular CLI Documentation](https://angular.io/cli)
- [npm Documentation](https://docs.npmjs.com)
- [Node.js Documentation](https://nodejs.org/docs)

---

**Besoin d'aide?** Consultez la documentation ou contactez l'équipe de support.
