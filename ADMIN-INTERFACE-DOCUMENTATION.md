# Interface d'Administration Angular - Tunisie Télécom

## 📋 Vue d'ensemble

Interface d'administration complète et professionnelle pour Tunisie Télécom, construite avec Angular 18 standalone components, TypeScript strict, et CSS custom properties. Conforme WCAG 2.1 AA avec design responsive mobile-first.

## 🎨 Design System

### Palette de Couleurs

```
Primary (Violet):
  - --color-primary: #6b21a8
  - --color-primary-light: #9333ea
  - --color-primary-lighter: #c084fc
  - --color-primary-dark: #581c87
  - --color-primary-darker: #3f0f5c

Secondary (Rose):
  - --color-secondary: #ec4899
  - --color-secondary-light: #f472b6
  - --color-secondary-lighter: #fbcfe8
  - --color-secondary-dark: #be185d

Accent (Bleu):
  - --color-accent: #3b82f6
  - --color-accent-light: #60a5fa
  - --color-accent-lighter: #dbeafe
  - --color-accent-dark: #1e40af

Neutral (Gris):
  - --color-gray-50 à --color-gray-900
```

### Typographie

- **Primary Font**: Plus Jakarta Sans (headings, UI)
- **Secondary Font**: DM Sans (body text)
- **Mono Font**: Courier New (code)

Tailles:
- xs: 0.75rem
- sm: 0.875rem
- base: 1rem
- lg: 1.125rem
- xl: 1.25rem
- 2xl: 1.5rem
- 3xl: 1.875rem
- 4xl: 2.25rem

### Espacements (système 4px)

```
--spacing-1: 0.25rem (4px)
--spacing-2: 0.5rem (8px)
--spacing-3: 0.75rem (12px)
--spacing-4: 1rem (16px)
--spacing-6: 1.5rem (24px)
--spacing-8: 2rem (32px)
--spacing-12: 3rem (48px)
--spacing-16: 4rem (64px)
--spacing-20: 5rem (80px)
--spacing-24: 6rem (96px)
```

### Border Radius

```
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
--radius-full: 9999px
```

### Ombres

```
--shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
--shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25)
```

### Transitions

```
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1)
```

## 🏗️ Architecture

### Structure des Dossiers

```
frontend/src/app/
├── shared/
│   ├── components/
│   │   ├── sidebar/
│   │   ├── header/
│   │   ├── hero-banner/
│   │   ├── feature-card/
│   │   └── index.ts
│   ├── layouts/
│   │   ├── app-shell/
│   │   └── index.ts
│   ├── services/
│   │   ├── accessibility.service.ts
│   │   └── index.ts
│   └── utils/
│       └── breakpoints.ts
├── features/
│   └── admin/
│       └── dashboard/
│           └── dashboard.component.ts
├── app.component.ts
└── app.routes.ts
```

## 📱 Composants

### 1. SidebarComponent

**Localisation**: `frontend/src/app/shared/components/sidebar/`

**Fonctionnalités**:
- Logo Tunisie Télécom avec gradient
- Navigation items avec icônes
- État actif visible avec barre latérale
- Collapsible sur mobile
- Animations smooth
- Accessibilité WCAG 2.1 AA

**Props**:
```typescript
// Aucune prop requise - utilise des données internes
```

**Utilisation**:
```typescript
import { SidebarComponent } from '@shared/components';

@Component({
  imports: [SidebarComponent]
})
export class MyComponent {}
```

### 2. HeaderComponent

**Localisation**: `frontend/src/app/shared/components/header/`

**Fonctionnalités**:
- Logo + titre
- Notification badge avec animation pulse
- Profile dropdown avec avatar
- Hamburger menu pour mobile
- Animations slide-down
- Fermeture au clic extérieur

**Props**:
```typescript
// Aucune prop requise - utilise des données internes
```

**Utilisation**:
```typescript
import { HeaderComponent } from '@shared/components';

@Component({
  imports: [HeaderComponent]
})
export class MyComponent {}
```

### 3. HeroBannerComponent

**Localisation**: `frontend/src/app/shared/components/hero-banner/`

**Fonctionnalités**:
- Gradient violet professionnel
- Motif géométrique SVG
- Titre + sous-titre
- 3 KPIs avec icônes
- Animations slide-in
- Responsive

**Props**:
```typescript
@Input() title: string = 'Bienvenue sur le Dashboard';
@Input() subtitle: string = 'Gérez efficacement vos données clients';
@Input() kpis: KPI[] = [
  {
    label: 'Clients Actifs',
    value: '12,543',
    icon: 'users',
    color: 'primary'
  },
  // ...
];
```

**Utilisation**:
```typescript
import { HeroBannerComponent } from '@shared/components';

@Component({
  imports: [HeroBannerComponent],
  template: `
    <app-hero-banner
      title="Mon Titre"
      subtitle="Mon sous-titre"
      [kpis]="myKpis">
    </app-hero-banner>
  `
})
export class MyComponent {}
```

### 4. FeatureCardComponent

**Localisation**: `frontend/src/app/shared/components/feature-card/`

**Fonctionnalités**:
- Icône + badge technologie
- Titre + description
- CTA avec flèche animée
- Hover lift effect
- Responsive
- Gradient top border

**Props**:
```typescript
@Input() title: string = 'Feature Title';
@Input() description: string = 'Feature description';
@Input() icon: string = 'chart';
@Input() badge: string | null = null;
@Input() color: 'primary' | 'secondary' | 'accent' = 'primary';
```

**Utilisation**:
```typescript
import { FeatureCardComponent } from '@shared/components';

@Component({
  imports: [FeatureCardComponent],
  template: `
    <app-feature-card
      title="Prédiction Churn"
      description="Identifiez les clients à risque"
      icon="chart"
      badge="ML"
      color="primary">
    </app-feature-card>
  `
})
export class MyComponent {}
```

### 5. AppShellComponent

**Localisation**: `frontend/src/app/shared/layouts/app-shell/`

**Fonctionnalités**:
- Layout CSS Grid
- Sidebar + Header + Main Content + Footer
- Responsive grid layout
- Sticky header
- Footer sticky
- Animations fade-in

**Utilisation**:
```typescript
// Utilisé comme layout parent dans les routes
const routes: Routes = [
  {
    path: 'admin',
    component: AppShellComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent }
    ]
  }
];
```

## 🎯 Responsive Design

### Breakpoints

```
xs: 320px   (Mobile)
sm: 640px   (Mobile landscape)
md: 768px   (Tablet)
lg: 1024px  (Desktop)
xl: 1280px  (Large desktop)
2xl: 1440px (Extra large)
```

### Mobile-First Approach

- Tous les styles de base ciblent mobile
- Media queries pour les écrans plus grands
- Bottom navigation sur mobile (à implémenter)
- Cards en colonne unique sur mobile
- Sidebar collapsible sur mobile

### Utilisation des Breakpoints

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

// Se désabonner
unsubscribe();
```

## ♿ Accessibilité WCAG 2.1 AA

### Conformité

- ✅ Contraste 4.5:1 pour le texte normal
- ✅ Contraste 3:1 pour le texte large
- ✅ Focus visible sur tous les éléments interactifs
- ✅ Navigation clavier complète
- ✅ aria-labels sur tous les boutons
- ✅ aria-live pour les notifications
- ✅ Respect de prefers-reduced-motion
- ✅ Respect de prefers-color-scheme
- ✅ Sémantique HTML correcte

### Service d'Accessibilité

```typescript
import { AccessibilityService } from '@shared/services';

@Component({...})
export class MyComponent {
  constructor(private a11y: AccessibilityService) {}

  ngOnInit() {
    // Annoncer un message aux lecteurs d'écran
    this.a11y.announce('Contenu chargé avec succès');

    // Vérifier les préférences utilisateur
    if (this.a11y.shouldReduceMotion()) {
      // Désactiver les animations
    }

    // Vérifier le contraste
    const meetsRequirement = this.a11y.meetsContrastRequirement(
      '#6b21a8',
      '#ffffff'
    );

    // Changer la taille de police
    this.a11y.setFontSize('large');

    // Focus sur un élément
    this.a11y.focusElement(element);
  }
}
```

## 🎬 Animations

### Animations Disponibles

```css
@keyframes fadeIn
@keyframes slideInUp
@keyframes slideInDown
@keyframes slideInLeft
@keyframes slideInRight
@keyframes pulse
@keyframes bounce
@keyframes rotate
```

### Utilisation

```typescript
// Dans les composants Angular
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  animations: [
    trigger('slideDown', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-8px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class MyComponent {}
```

## 🚀 Démarrage Rapide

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

## 📦 Dépendances

- Angular 18+
- TypeScript 5.2+
- SCSS/SASS
- RxJS 7+

## 🔧 Configuration

### Environment

Fichiers de configuration:
- `frontend/src/environments/environment.ts` (développement)
- `frontend/src/environments/environment.prod.ts` (production)

### CSS Custom Properties

Tous les styles utilisent des CSS custom properties définies dans `frontend/src/styles.scss`.

Pour personnaliser les couleurs:

```scss
:root {
  --color-primary: #6b21a8;
  --color-secondary: #ec4899;
  --color-accent: #3b82f6;
}
```

## 📊 Dashboard

### Composants du Dashboard

1. **HeroBanner**: Affiche les KPIs principaux
2. **Features Grid**: Affiche les fonctionnalités principales
3. **Stats Grid**: Affiche les statistiques clés
4. **Actions Grid**: Affiche les actions rapides

### Données du Dashboard

Les données sont actuellement mockées dans le composant. Pour intégrer une API:

```typescript
@Component({...})
export class DashboardComponent implements OnInit {
  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getKpis().subscribe(kpis => {
      this.kpis = kpis;
    });
  }
}
```

## 🎨 Personnalisation

### Changer les Couleurs

Modifiez `frontend/src/styles.scss`:

```scss
:root {
  --color-primary: #votre-couleur;
  --color-secondary: #votre-couleur;
  --color-accent: #votre-couleur;
}
```

### Changer les Polices

Modifiez les imports Google Fonts dans `frontend/src/styles.scss`:

```scss
@import url('https://fonts.googleapis.com/css2?family=VotrePolice:wght@400;500;600;700&display=swap');

:root {
  --font-primary: 'VotrePolice', sans-serif;
}
```

### Ajouter des Composants

1. Créez un nouveau dossier dans `frontend/src/app/shared/components/`
2. Créez le fichier `.component.ts` avec `standalone: true`
3. Exportez-le dans `frontend/src/app/shared/components/index.ts`
4. Importez-le où nécessaire

## 🧪 Tests

### Tests Unitaires

```bash
npm run test
```

### Tests E2E

```bash
npm run e2e
```

## 📝 Bonnes Pratiques

### TypeScript Strict

Tous les fichiers utilisent `strict: true` dans `tsconfig.json`:

```typescript
// ✅ Bon
const name: string = 'Admin';
const count: number = 0;

// ❌ Mauvais
const name = 'Admin'; // Type implicite
```

### Standalone Components

Tous les composants sont standalone:

```typescript
@Component({
  standalone: true,
  imports: [CommonModule, RouterLink]
})
export class MyComponent {}
```

### Signals

Utilisez les signals pour la réactivité:

```typescript
import { signal } from '@angular/core';

export class MyComponent {
  isOpen = signal(false);

  toggle() {
    this.isOpen.update(value => !value);
  }
}
```

## 🐛 Dépannage

### Problème: Styles non appliqués

**Solution**: Vérifiez que `frontend/src/styles.scss` est importé dans `angular.json`:

```json
{
  "styles": [
    "src/styles.scss"
  ]
}
```

### Problème: Animations saccadées

**Solution**: Vérifiez les préférences utilisateur:

```typescript
if (this.a11y.shouldReduceMotion()) {
  // Désactiver les animations
}
```

### Problème: Responsive ne fonctionne pas

**Solution**: Vérifiez le viewport meta tag dans `frontend/src/index.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## 📚 Ressources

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
