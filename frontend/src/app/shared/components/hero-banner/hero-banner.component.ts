import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface KPI {
  label: string;
  value: string | number;
  icon: string;
  color: 'primary' | 'secondary' | 'accent';
}

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="hero-banner" role="region" [attr.aria-label]="'Hero banner'">
      <div class="hero-background">
        <div class="gradient-overlay"></div>
        <svg class="geometric-pattern" viewBox="0 0 1200 400" preserveAspectRatio="none">
          <defs>
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="rgba(255, 255, 255, 0.1)"></circle>
            </pattern>
            <pattern id="grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="1"></path>
            </pattern>
          </defs>
          <rect width="1200" height="400" fill="url(#grid)"></rect>
          <rect width="1200" height="400" fill="url(#dots)"></rect>
          <circle cx="100" cy="50" r="80" fill="rgba(236, 72, 153, 0.1)"></circle>
          <circle cx="1100" cy="350" r="120" fill="rgba(59, 130, 246, 0.1)"></circle>
        </svg>
      </div>

      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">{{ title }}</h1>
          <p class="hero-subtitle">{{ subtitle }}</p>
        </div>

        <div class="kpi-grid">
          <div 
            *ngFor="let kpi of kpis"
            class="kpi-card"
            [class]="'kpi-' + kpi.color"
            role="region"
            [attr.aria-label]="kpi.label + ': ' + kpi.value">
            <div class="kpi-icon">
              <svg [innerHTML]="getIcon(kpi.icon)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"></svg>
            </div>
            <div class="kpi-content">
              <p class="kpi-label">{{ kpi.label }}</p>
              <p class="kpi-value">{{ kpi.value }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      --hero-height: 400px;
    }

    .hero-banner {
      position: relative;
      height: var(--hero-height);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;

      @media (max-width: 767px) {
        --hero-height: 500px;
      }
    }

    .hero-background {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 50%, var(--color-secondary) 100%);
      z-index: 0;
    }

    .gradient-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0),
        rgba(0, 0, 0, 0.1)
      );
      z-index: 1;
    }

    .geometric-pattern {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      opacity: 0.5;
    }

    .hero-content {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 1440px;
      padding: var(--spacing-8) var(--spacing-4);
      display: flex;
      flex-direction: column;
      gap: var(--spacing-8);

      @media (min-width: 768px) {
        padding: var(--spacing-12) var(--spacing-6);
      }

      @media (min-width: 1024px) {
        padding: var(--spacing-12) var(--spacing-8);
      }
    }

    .hero-text {
      color: var(--color-white);
      text-align: center;
      animation: slideInUp 600ms ease-out;
    }

    .hero-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin: 0 0 var(--spacing-4) 0;
      line-height: var(--line-height-tight);

      @media (max-width: 767px) {
        font-size: var(--font-size-3xl);
      }
    }

    .hero-subtitle {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-medium);
      margin: 0;
      opacity: 0.95;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;

      @media (max-width: 767px) {
        font-size: var(--font-size-base);
      }
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: var(--spacing-4);
      animation: slideInUp 600ms ease-out 100ms both;

      @media (max-width: 767px) {
        grid-template-columns: 1fr;
      }
    }

    .kpi-card {
      background-color: rgba(255, 255, 255, 0.95);
      border-radius: var(--radius-lg);
      padding: var(--spacing-6);
      display: flex;
      align-items: center;
      gap: var(--spacing-4);
      box-shadow: var(--shadow-lg);
      transition: all var(--transition-base);
      backdrop-filter: blur(10px);

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-xl);
      }

      &:focus-within {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }
    }

    .kpi-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      svg {
        width: 28px;
        height: 28px;
      }
    }

    .kpi-primary .kpi-icon {
      background-color: rgba(107, 33, 168, 0.1);
      color: var(--color-primary);
    }

    .kpi-secondary .kpi-icon {
      background-color: rgba(236, 72, 153, 0.1);
      color: var(--color-secondary);
    }

    .kpi-accent .kpi-icon {
      background-color: rgba(59, 130, 246, 0.1);
      color: var(--color-accent);
    }

    .kpi-content {
      flex: 1;
    }

    .kpi-label {
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-medium);
      color: var(--color-gray-500);
      margin: 0 0 var(--spacing-1) 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .kpi-value {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-gray-900);
      margin: 0;
    }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class HeroBannerComponent {
  @Input() title = 'Bienvenue sur le Dashboard';
  @Input() subtitle = 'Gérez efficacement vos données clients et prédictions de churn';
  @Input() kpis: KPI[] = [
    {
      label: 'Clients Actifs',
      value: '12,543',
      icon: 'users',
      color: 'primary'
    },
    {
      label: 'Alertes Churn',
      value: '342',
      icon: 'alert',
      color: 'secondary'
    },
    {
      label: 'Prédictions',
      value: '98.5%',
      icon: 'chart',
      color: 'accent'
    }
  ];

  getIcon(iconName: string): string {
    const icons: { [key: string]: string } = {
      users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
      alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
      chart: '<line x1="12" y1="2" x2="12" y2="22"></line><path d="M17 5H9.5a1.5 1.5 0 0 0 0 3h5a1.5 1.5 0 0 1 0 3h-5a1.5 1.5 0 0 0 0 3h7.5"></path>'
    };
    return icons[iconName] || '';
  }
}
