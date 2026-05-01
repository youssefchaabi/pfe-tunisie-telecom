import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroBannerComponent } from '../../../shared/components/hero-banner/hero-banner.component';
import { FeatureCardComponent } from '../../../shared/components/feature-card/feature-card.component';

interface Feature {
  title: string;
  description: string;
  icon: string;
  badge: string;
  color: 'primary' | 'secondary' | 'accent';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, HeroBannerComponent, FeatureCardComponent],
  template: `
    <!-- Hero Banner -->
    <app-hero-banner
      [title]="'Bienvenue sur le Dashboard Tunisie Télécom'"
      [subtitle]="'Gérez efficacement vos données clients et prédictions de churn en temps réel'"
      [kpis]="kpis">
    </app-hero-banner>

    <!-- Main Content -->
    <section class="dashboard-content" role="region" aria-label="Dashboard content">
      <div class="container">
        <!-- Features Section -->
        <div class="features-section">
          <div class="section-header">
            <h2>Fonctionnalités Principales</h2>
            <p>Explorez les outils puissants pour optimiser votre gestion client</p>
          </div>

          <div class="features-grid">
            <app-feature-card
              *ngFor="let feature of features"
              [title]="feature.title"
              [description]="feature.description"
              [icon]="feature.icon"
              [badge]="feature.badge"
              [color]="feature.color">
            </app-feature-card>
          </div>
        </div>

        <!-- Stats Section -->
        <div class="stats-section">
          <div class="section-header">
            <h2>Statistiques Clés</h2>
            <p>Aperçu des performances et métriques importantes</p>
          </div>

          <div class="stats-grid">
            <div class="stat-card" *ngFor="let stat of stats">
              <div class="stat-icon" [class]="'stat-' + stat.type">
                <svg [innerHTML]="getStatIcon(stat.type)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"></svg>
              </div>
              <div class="stat-content">
                <p class="stat-label">{{ stat.label }}</p>
                <p class="stat-value">{{ stat.value }}</p>
                <p class="stat-change" [class.positive]="stat.change > 0" [class.negative]="stat.change < 0">
                  <span class="change-icon">{{ stat.change > 0 ? '↑' : '↓' }}</span>
                  {{ Math.abs(stat.change) }}% vs mois dernier
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions Section -->
        <div class="actions-section">
          <div class="section-header">
            <h2>Actions Rapides</h2>
            <p>Accédez rapidement aux fonctionnalités les plus utilisées</p>
          </div>

          <div class="actions-grid">
            <button class="action-btn action-primary" (click)="handleAction('churn')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="2" x2="12" y2="22"></line>
                <path d="M17 5H9.5a1.5 1.5 0 0 0 0 3h5a1.5 1.5 0 0 1 0 3h-5a1.5 1.5 0 0 0 0 3h7.5"></path>
              </svg>
              <span>Analyser le Churn</span>
            </button>

            <button class="action-btn action-secondary" (click)="handleAction('users')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <span>Gérer les Utilisateurs</span>
            </button>

            <button class="action-btn action-accent" (click)="handleAction('export')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Exporter les Données</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .dashboard-content {
      padding: var(--spacing-8) 0;

      @media (max-width: 767px) {
        padding: var(--spacing-6) 0;
      }
    }

    .container {
      width: 100%;
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 var(--spacing-4);

      @media (min-width: 768px) {
        padding: 0 var(--spacing-6);
      }

      @media (min-width: 1024px) {
        padding: 0 var(--spacing-8);
      }
    }

    .section-header {
      margin-bottom: var(--spacing-8);
      text-align: center;

      h2 {
        font-size: var(--font-size-3xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-gray-900);
        margin: 0 0 var(--spacing-2) 0;

        @media (max-width: 767px) {
          font-size: var(--font-size-2xl);
        }
      }

      p {
        font-size: var(--font-size-lg);
        color: var(--color-gray-600);
        margin: 0;

        @media (max-width: 767px) {
          font-size: var(--font-size-base);
        }
      }
    }

    /* Features Section */
    .features-section {
      margin-bottom: var(--spacing-20);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--spacing-6);

      @media (max-width: 767px) {
        grid-template-columns: 1fr;
        gap: var(--spacing-4);
      }
    }

    /* Stats Section */
    .stats-section {
      margin-bottom: var(--spacing-20);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: var(--spacing-6);

      @media (max-width: 767px) {
        grid-template-columns: 1fr;
        gap: var(--spacing-4);
      }
    }

    .stat-card {
      background-color: var(--color-white);
      border-radius: var(--radius-lg);
      padding: var(--spacing-6);
      display: flex;
      gap: var(--spacing-4);
      box-shadow: var(--shadow-md);
      transition: all var(--transition-base);
      border-left: 4px solid transparent;

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
      }

      @media (max-width: 767px) {
        padding: var(--spacing-4);
      }
    }

    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      svg {
        width: 32px;
        height: 32px;
      }

      &.stat-users {
        background-color: rgba(107, 33, 168, 0.1);
        color: var(--color-primary);
        border-left-color: var(--color-primary);
      }

      &.stat-alerts {
        background-color: rgba(236, 72, 153, 0.1);
        color: var(--color-secondary);
        border-left-color: var(--color-secondary);
      }

      &.stat-predictions {
        background-color: rgba(59, 130, 246, 0.1);
        color: var(--color-accent);
        border-left-color: var(--color-accent);
      }

      &.stat-revenue {
        background-color: rgba(16, 185, 129, 0.1);
        color: var(--color-success);
        border-left-color: var(--color-success);
      }
    }

    .stat-content {
      flex: 1;
    }

    .stat-label {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--color-gray-600);
      margin: 0 0 var(--spacing-2) 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-gray-900);
      margin: 0 0 var(--spacing-2) 0;
    }

    .stat-change {
      font-size: var(--font-size-sm);
      color: var(--color-gray-600);
      margin: 0;
      display: flex;
      align-items: center;
      gap: var(--spacing-1);

      &.positive {
        color: var(--color-success);
      }

      &.negative {
        color: var(--color-error);
      }

      .change-icon {
        font-weight: var(--font-weight-bold);
      }
    }

    /* Actions Section */
    .actions-section {
      margin-bottom: var(--spacing-12);
    }

    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: var(--spacing-4);

      @media (max-width: 767px) {
        grid-template-columns: 1fr;
      }
    }

    .action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-3);
      padding: var(--spacing-6);
      border-radius: var(--radius-lg);
      border: none;
      font-weight: var(--font-weight-semibold);
      font-size: var(--font-size-base);
      cursor: pointer;
      transition: all var(--transition-base);
      box-shadow: var(--shadow-md);

      svg {
        width: 32px;
        height: 32px;
      }

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }

      @media (max-width: 767px) {
        padding: var(--spacing-4);
        font-size: var(--font-size-sm);

        svg {
          width: 24px;
          height: 24px;
        }
      }
    }

    .action-primary {
      background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
      color: var(--color-white);
      box-shadow: var(--shadow-primary);

      &:hover {
        box-shadow: var(--shadow-lg);
      }
    }

    .action-secondary {
      background: linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light));
      color: var(--color-white);
      box-shadow: var(--shadow-secondary);

      &:hover {
        box-shadow: var(--shadow-lg);
      }
    }

    .action-accent {
      background: linear-gradient(135deg, var(--color-accent), var(--color-accent-light));
      color: var(--color-white);
      box-shadow: var(--shadow-accent);

      &:hover {
        box-shadow: var(--shadow-lg);
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  Math = Math;

  kpis = [
    {
      label: 'Clients Actifs',
      value: '12,543',
      icon: 'users',
      color: 'primary' as const
    },
    {
      label: 'Alertes Churn',
      value: '342',
      icon: 'alert',
      color: 'secondary' as const
    },
    {
      label: 'Prédictions',
      value: '98.5%',
      icon: 'chart',
      color: 'accent' as const
    }
  ];

  features: Feature[] = [
    {
      title: 'Prédiction Churn',
      description: 'Identifiez les clients à risque de départ avec une précision de 98.5% grâce à nos modèles ML avancés.',
      icon: 'chart',
      badge: 'ML',
      color: 'primary'
    },
    {
      title: 'Gestion Utilisateurs',
      description: 'Gérez efficacement vos utilisateurs, leurs rôles et permissions avec une interface intuitive.',
      icon: 'users',
      badge: 'Admin',
      color: 'secondary'
    },
    {
      title: 'Alertes Temps Réel',
      description: 'Recevez des notifications instantanées sur les événements critiques et les anomalies détectées.',
      icon: 'alert',
      badge: 'Notifications',
      color: 'accent'
    },
    {
      title: 'Rapports Avancés',
      description: 'Générez des rapports détaillés et exportez les données dans plusieurs formats.',
      icon: 'zap',
      badge: 'Export',
      color: 'primary'
    },
    {
      title: 'Analyse Comportement',
      description: 'Analysez les patterns de comportement client pour optimiser vos stratégies de rétention.',
      icon: 'target',
      badge: 'Analytics',
      color: 'secondary'
    },
    {
      title: 'Intégrations API',
      description: 'Connectez facilement vos systèmes existants via nos APIs robustes et bien documentées.',
      icon: 'settings',
      badge: 'API',
      color: 'accent'
    }
  ];

  stats = [
    {
      label: 'Clients Actifs',
      value: '12,543',
      change: 12.5,
      type: 'users'
    },
    {
      label: 'Alertes Churn',
      value: '342',
      change: -8.2,
      type: 'alerts'
    },
    {
      label: 'Taux de Prédiction',
      value: '98.5%',
      change: 5.3,
      type: 'predictions'
    },
    {
      label: 'Revenu Mensuel',
      value: '2.5M TND',
      change: 15.8,
      type: 'revenue'
    }
  ];

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // Load dashboard data from service
    console.log('Loading dashboard data...');
  }

  handleAction(action: string): void {
    console.log('Action triggered:', action);
    // Handle action navigation
  }

  getStatIcon(type: string): string {
    const icons: { [key: string]: string } = {
      users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
      alerts: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
      predictions: '<line x1="12" y1="2" x2="12" y2="22"></line><path d="M17 5H9.5a1.5 1.5 0 0 0 0 3h5a1.5 1.5 0 0 1 0 3h-5a1.5 1.5 0 0 0 0 3h7.5"></path>',
      revenue: '<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a1.5 1.5 0 0 0 0 3h5a1.5 1.5 0 0 1 0 3h-5a1.5 1.5 0 0 0 0 3h7.5"></path>'
    };
    return icons[type] || '';
  }
}
