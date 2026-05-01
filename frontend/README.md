# Interface d'Administration Angular - Tunisie Télécom

## 🎯 Objectif

Interface d'administration complète et professionnelle pour Tunisie Télécom, construite avec Angular 18 standalone components, TypeScript strict, et CSS custom properties.

## ✨ Caractéristiques

- ✅ **Design System Complet** : Palette de couleurs, typographie, espacements, ombres
- ✅ **Composants Réutilisables** : Sidebar, Header, HeroBanner, FeatureCard, AppShell
- ✅ **Accessibilité WCAG 2.1 AA** : Contraste, focus visible, navigation clavier, aria-labels
- ✅ **Responsive Design** : Mobile-first, breakpoints multiples
- ✅ **Animations Fluides** : Transitions, animations CSS, respect prefers-reduced-motion
- ✅ **TypeScript Strict** : Pas de any types, interfaces bien typées
- ✅ **Standalone Components** : Pas de modules, architecture moderne
- ✅ **Performance Optimisée** : Lazy loading, CSS optimisé, Signals

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm 9+
- Angular CLI 18+

### Installation

```bash
cd frontend
npm install
```

### Développement

```bash
npm start
# ou
ng serve
```

Accédez à `http://localhost:4200`

### Build Production

```bash
npm run build
# ou
ng build --configuration production
```

## 📁 Structure du Projet

```
frontend/
├── src/
│   ├── app/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── sidebar/
│   │   │   │   ├── header/
│   │   │   │   ├── hero-banner/
│   │   │   │   ├── feature-card/
│   │   │   │   └── index.ts
│   │   │   ├── layouts/
│   │   │   │   ├── app-shell/
│   │   │   │   └── index.ts
│   │   │   ├── services/
│   │   │   │   ├── accessibility.service.ts
│   │   │   │   └── index.ts
│   │   │   └── utils/
│   │   │       └── breakpoints.ts
│   │   ├── features/
│   │   │   └── admin/
│   │   │       └── dashboard/
│   │   │           └── dashboard.component.ts
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── styles.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── tsconfig.json
├── package.json
└── README.md
```

## 🎨 Design System

### Couleurs

```
Primary (Violet): #6b21a8
Secondary (Rose): #ec4899
Accent (Bleu): #3b82f6
```

### Typographie

- **Primary**: Plus Jakarta Sans
- **Secondary**: DM Sans
- **Mono**: Courier New

### Espacements

Système 4px : 1, 2, 3, 4, 6, 8, 12, 16, 20, 24

## 📱 Composants

### SidebarComponent

Navigation principale avec logo, items, et collapsible sur mobile.

```typescript
import { SidebarComponent } from '@shared/components';

@Component({
  imports: [SidebarComponent]
})
export class MyComponent {}
```

### HeaderComponent

Header sticky avec notifications et profile dropdown.

```typescript
import { HeaderComponent } from '@shared/components';

@Component({
  imports: [HeaderComponent]
})
export class MyComponent {}
```

### HeroBannerComponent

Banner avec gradient, motif géométrique et KPIs.

```typescript
import { HeroBannerComponent } from '@shared/components';

@Component({
  imports: [HeroBannerComponent],
  template: `
    <app-hero-banner
      title="Titre"
      subtitle="Sous-titre"
      [kpis]="kpis">
    </app-hero-banner>
  `
})
export class MyComponent {}
```

### FeatureCardComponent

Card avec icône, badge, titre, description et CTA.

```typescript
import { FeatureCardComponent } from '@shared/components';

@Component({
  imports: [FeatureCardComponent],
  template: `
    <app-feature-card
      title="Titre"
      description="Description"
      icon="chart"
      badge="Badge"
      color="primary">
    </app-feature-card>
  `
})
export class MyComponent {}
```

### AppShellComponent

Layout principal avec Sidebar, Header, Main Content et Footer.

```typescript
// Utilisé comme layout parent dans les routes
const routes: Routes = [
  {
    path: 'admin',
    component: AppShellComponent,
    children: [...]
  }
];
```

## ♿ Accessibilité

### Conformité WCAG 2.1 AA

- ✅ Contraste 4.5:1 pour le texte normal
- ✅ Contraste 3:1 pour le texte large
- ✅ Focus visible sur tous les éléments
- ✅ Navigation clavier complète
- ✅ aria-labels sur tous les boutons
- ✅ aria-live pour les notifications
- ✅ Respect prefers-reduced-motion
- ✅ Respect prefers-color-scheme
- ✅ Sémantique HTML correcte

### Service d'Accessibilité

```typescript
import { AccessibilityService } from '@shared/services';

constructor(private a11y: AccessibilityService) {}

ngOnInit() {
  // Annoncer un message
  this.a11y.announce('Contenu chargé');

  // Vérifier les préférences
  if (this.a11y.shouldReduceMotion()) {
    // Désactiver les animations
  }

  // Changer la taille de police
  this.a11y.setFontSize('large');
}
```

## 📱 Responsive Design

### Breakpoints

- xs: 320px (Mobile)
- sm: 640px (Mobile landscape)
- md: 768px (Tablet)
- lg: 1024px (Desktop)
- xl: 1280px (Large desktop)
- 2xl: 1440px (Extra large)

### Utilisation

```typescript
import { matchesMediaQuery, onMediaQueryChange } from '@shared/utils/breakpoints';

// Vérifier un breakpoint
if (matchesMediaQuery('md')) {
  // Écran >= 768px
}

// Écouter les changements
const unsubscribe = onMediaQueryChange('lg', (matches) => {
  if (matches) {
    // Écran >= 1024px
  }
});
```

## 🔧 Configuration

### Environment

Fichiers de configuration:
- `src/environments/environment.ts` (développement)
- `src/environments/environment.prod.ts` (production)

### CSS Custom Properties

Tous les styles utilisent des CSS custom properties définies dans `src/styles.scss`.

```scss
:root {
  --color-primary: #6b21a8;
  --color-secondary: #ec4899;
  --color-accent: #3b82f6;
  // ... plus de variables
}
```

## 📚 Documentation

- [Documentation Complète](../ADMIN-INTERFACE-DOCUMENTATION.md)
- [Guide d'Utilisation](../ADMIN-INTERFACE-USAGE-GUIDE.md)
- [Checklist de Qualité](../ADMIN-INTERFACE-QUALITY-CHECKLIST.md)

## 🧪 Tests

### Tests Unitaires

```bash
npm run test
```

### Tests E2E

```bash
npm run e2e
```

## 🚀 Déploiement

### Build Production

```bash
npm run build
```

### Servir Statiquement

```bash
npm install -g http-server
http-server dist/frontend
```

## 📊 Performance

### Lighthouse

- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

### Optimisations

- Lazy loading des routes
- CSS optimisé
- Animations performantes
- Signals pour la réactivité
- OnPush change detection

## 🐛 Dépannage

### Styles non appliqués

Vérifiez que `src/styles.scss` est importé dans `angular.json`:

```json
{
  "styles": ["src/styles.scss"]
}
```

### Animations saccadées

Vérifiez les préférences utilisateur:

```typescript
if (this.a11y.shouldReduceMotion()) {
  // Désactiver les animations
}
```

### Responsive ne fonctionne pas

Vérifiez le viewport meta tag dans `src/index.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## 📝 Bonnes Pratiques

### TypeScript Strict

```typescript
// ✅ Bon
const name: string = 'Admin';

// ❌ Mauvais
const name = 'Admin'; // Type implicite
```

### Standalone Components

```typescript
@Component({
  standalone: true,
  imports: [CommonModule]
})
export class MyComponent {}
```

### Signals

```typescript
import { signal } from '@angular/core';

export class MyComponent {
  isOpen = signal(false);

  toggle() {
    this.isOpen.update(value => !value);
  }
}
```

## 🔗 Ressources

- [Angular Documentation](https://angular.io)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)

## 📄 Licence

Propriétaire - Tunisie Télécom

## 👥 Support

Pour toute question ou problème, contactez l'équipe de développement.

---

**Version**: 1.0.0  
**Dernière mise à jour**: 2024  
**Auteur**: Équipe de Développement Tunisie Télécom
