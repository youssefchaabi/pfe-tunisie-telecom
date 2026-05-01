import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="feature-card" [class]="'card-' + color">
      <div class="card-header">
        <div class="card-icon">
          <svg [innerHTML]="getIcon(icon)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"></svg>
        </div>
        <span class="card-badge" *ngIf="badge">{{ badge }}</span>
      </div>

      <div class="card-content">
        <h3 class="card-title">{{ title }}</h3>
        <p class="card-description">{{ description }}</p>
      </div>

      <div class="card-footer">
        <a href="#" class="card-cta" [attr.aria-label]="'Learn more about ' + title">
          <span>En savoir plus</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>
    </article>
  `,
  styles: [`
    :host {
      display: block;
    }

    .feature-card {
      background-color: var(--color-white);
      border-radius: var(--radius-lg);
      padding: var(--spacing-6);
      display: flex;
      flex-direction: column;
      gap: var(--spacing-4);
      box-shadow: var(--shadow-md);
      transition: all var(--transition-base);
      border: 2px solid transparent;
      cursor: pointer;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--card-color-start), var(--card-color-end));
        transform: scaleX(0);
        transform-origin: left;
        transition: transform var(--transition-base);
      }

      &:hover {
        transform: translateY(-8px);
        box-shadow: var(--shadow-lg);
        border-color: var(--card-color-start);

        &::before {
          transform: scaleX(1);
        }

        .card-cta {
          gap: var(--spacing-3);
        }
      }

      &:focus-within {
        outline: 2px solid var(--card-color-start);
        outline-offset: 2px;
      }

      @media (max-width: 767px) {
        padding: var(--spacing-4);
      }
    }

    .card-primary {
      --card-color-start: var(--color-primary);
      --card-color-end: var(--color-primary-light);
    }

    .card-secondary {
      --card-color-start: var(--color-secondary);
      --card-color-end: var(--color-secondary-light);
    }

    .card-accent {
      --card-color-start: var(--color-accent);
      --card-color-end: var(--color-accent-light);
    }

    .card-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--spacing-4);
    }

    .card-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: linear-gradient(135deg, var(--card-color-start), var(--card-color-end));
      color: var(--color-white);

      svg {
        width: 28px;
        height: 28px;
      }
    }

    .card-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--spacing-1) var(--spacing-2);
      background-color: var(--card-color-start);
      color: var(--color-white);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-bold);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .card-content {
      flex: 1;
    }

    .card-title {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semibold);
      color: var(--color-gray-900);
      margin: 0 0 var(--spacing-2) 0;
    }

    .card-description {
      font-size: var(--font-size-sm);
      color: var(--color-gray-600);
      margin: 0;
      line-height: var(--line-height-relaxed);
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }

    .card-cta {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-2);
      padding: var(--spacing-2) var(--spacing-3);
      color: var(--card-color-start);
      font-weight: var(--font-weight-semibold);
      font-size: var(--font-size-sm);
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: all var(--transition-base);
      position: relative;

      &:hover {
        background-color: rgba(107, 33, 168, 0.05);
      }

      &:focus-visible {
        outline: 2px solid var(--card-color-start);
        outline-offset: 2px;
      }

      svg {
        width: 18px;
        height: 18px;
        transition: transform var(--transition-base);
      }
    }

    @media (max-width: 767px) {
      .card-title {
        font-size: var(--font-size-base);
      }

      .card-description {
        font-size: var(--font-size-xs);
      }
    }
  `]
})
export class FeatureCardComponent {
  @Input() title = 'Feature Title';
  @Input() description = 'Feature description goes here';
  @Input() icon = 'chart';
  @Input() badge: string | null = null;
  @Input() color: 'primary' | 'secondary' | 'accent' = 'primary';

  getIcon(iconName: string): string {
    const icons: { [key: string]: string } = {
      chart: '<line x1="12" y1="2" x2="12" y2="22"></line><path d="M17 5H9.5a1.5 1.5 0 0 0 0 3h5a1.5 1.5 0 0 1 0 3h-5a1.5 1.5 0 0 0 0 3h7.5"></path>',
      users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
      alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
      settings: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m2.12 2.12l4.24 4.24M1 12h6m6 0h6m-16.78 7.78l4.24-4.24m2.12-2.12l4.24-4.24"></path>',
      zap: '<polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polyline>',
      target: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>'
    };
    return icons[iconName] || icons['chart'];
  }
}
