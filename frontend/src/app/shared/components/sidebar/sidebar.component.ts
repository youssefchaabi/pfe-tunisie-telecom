import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar" [class.collapsed]="isCollapsed()">
      <!-- Logo Section -->
      <div class="sidebar-header">
        <div class="logo-container" [routerLink]="'/admin/dashboard'" style="cursor: pointer;">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
          </div>
          <div class="logo-text" *ngIf="!isCollapsed()">
            <h2>Tunisie Télécom</h2>
            <p>Administration</p>
          </div>
        </div>
      </div>

      <!-- Navigation Items -->
      <nav class="sidebar-nav" role="navigation" [attr.aria-label]="'Main navigation'">
        <div class="nav-section">
          <p class="nav-section-title" *ngIf="!isCollapsed()">MENU PRINCIPAL</p>
          <ul class="nav-list">
            <li *ngFor="let item of navItems" class="nav-item">
              <a 
                [routerLink]="item.route"
                routerLinkActive="active"
                [routerLinkActiveOptions]="{ exact: true }"
                class="nav-link"
                [attr.aria-current]="isActive(item.route) ? 'page' : null"
                [title]="item.label">
                <span class="nav-icon">
                  <svg [innerHTML]="getIcon(item.icon)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"></svg>
                </span>
                <span class="nav-label" *ngIf="!isCollapsed()">{{ item.label }}</span>
                <span class="nav-badge" *ngIf="item.badge && !isCollapsed()">{{ item.badge }}</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <!-- Toggle Button -->
      <div class="sidebar-toggle">
        <button 
          class="toggle-btn"
          (click)="toggleCollapse()"
          [attr.aria-label]="isCollapsed() ? 'Expand sidebar' : 'Collapse sidebar'"
          [attr.aria-expanded]="!isCollapsed()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [class.rotated]="isCollapsed()">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      </div>

      <!-- Footer Section -->
      <div class="sidebar-footer" *ngIf="!isCollapsed()">
        <div class="footer-content">
          <div class="footer-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          </div>
          <div class="footer-text">
            <p class="footer-title">Version 1.0.0</p>
            <p class="footer-subtitle">© 2026 Tunisie Télécom</p>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    :host {
      --sidebar-width: 260px;
      --sidebar-width-collapsed: 70px;
      --sidebar-bg: #ffffff;
      --sidebar-border: #e5e7eb;
      --nav-hover-bg: #f3f4f6;
      --nav-active-bg: #ede9fe;
      --nav-active-color: #7c3aed;
    }

    .sidebar {
      position: fixed;
      left: 0;
      top: 0;
      height: 100vh;
      width: var(--sidebar-width);
      background-color: var(--sidebar-bg);
      border-right: 1px solid var(--sidebar-border);
      display: flex;
      flex-direction: column;
      z-index: var(--z-sticky);
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);

      &.collapsed {
        width: var(--sidebar-width-collapsed);
      }
    }

    .sidebar-header {
      padding: 20px 16px;
      border-bottom: 1px solid var(--sidebar-border);
      flex-shrink: 0;
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 12px;
      transition: all 0.3s ease;

      &:hover {
        opacity: 0.8;
      }
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
      box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.3);

      svg {
        width: 22px;
        height: 22px;
      }
    }

    .logo-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;

      h2 {
        font-size: 16px;
        font-weight: 700;
        margin: 0;
        line-height: 1.2;
        color: #1f2937;
        white-space: nowrap;
      }

      p {
        font-size: 12px;
        font-weight: 500;
        margin: 0;
        color: #6b7280;
        white-space: nowrap;
      }
    }

    .sidebar-nav {
      flex: 1;
      padding: 16px 0;
      overflow-y: auto;
      overflow-x: hidden;

      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background: #d1d5db;
        border-radius: 3px;

        &:hover {
          background: #9ca3af;
        }
      }
    }

    .nav-section {
      padding: 0 12px;
    }

    .nav-section-title {
      font-size: 11px;
      font-weight: 600;
      color: #9ca3af;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 8px 12px;
      padding: 0;
    }

    .nav-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 0;
      margin: 0;
    }

    .nav-item {
      position: relative;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      color: #4b5563;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.2s ease;
      position: relative;
      text-decoration: none;
      cursor: pointer;

      &:hover {
        background-color: var(--nav-hover-bg);
        color: #1f2937;
      }

      &:focus-visible {
        outline: 2px solid #7c3aed;
        outline-offset: 2px;
      }

      &.active {
        background-color: var(--nav-active-bg);
        color: var(--nav-active-color);
        font-weight: 600;

        .nav-icon {
          color: var(--nav-active-color);
        }
      }
    }

    .collapsed .nav-link {
      justify-content: center;
      padding: 12px;
    }

    .nav-icon {
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: #6b7280;
      transition: color 0.2s ease;

      svg {
        width: 100%;
        height: 100%;
      }
    }

    .nav-link:hover .nav-icon {
      color: #1f2937;
    }

    .nav-link.active .nav-icon {
      color: var(--nav-active-color);
    }

    .nav-label {
      flex: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nav-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .sidebar-toggle {
      padding: 12px 16px;
      border-top: 1px solid var(--sidebar-border);
      flex-shrink: 0;
    }

    .toggle-btn {
      width: 100%;
      height: 36px;
      border-radius: 8px;
      background-color: #f9fafb;
      border: 1px solid var(--sidebar-border);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #6b7280;
      transition: all 0.2s ease;

      &:hover {
        background-color: #f3f4f6;
        border-color: #d1d5db;
        color: #1f2937;
      }

      &:focus-visible {
        outline: 2px solid #7c3aed;
        outline-offset: 2px;
      }

      svg {
        width: 18px;
        height: 18px;
        transition: transform 0.3s ease;

        &.rotated {
          transform: rotate(180deg);
        }
      }
    }

    .sidebar-footer {
      padding: 16px;
      border-top: 1px solid var(--sidebar-border);
      flex-shrink: 0;
    }

    .footer-content {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
      border-radius: 8px;
    }

    .footer-icon {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;

      svg {
        width: 16px;
        height: 16px;
      }
    }

    .footer-text {
      flex: 1;
      overflow: hidden;
    }

    .footer-title {
      font-size: 12px;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 2px 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .footer-subtitle {
      font-size: 11px;
      color: #6b7280;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    @media (max-width: 767px) {
      .sidebar {
        &.collapsed {
          width: var(--sidebar-width-collapsed);
        }
      }
    }
  `]
})
export class SidebarComponent implements OnInit {
  isCollapsed = signal(false);
  navItems: NavItem[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.initializeNavItems();
    this.setupMobileResponsiveness();
  }

  private initializeNavItems(): void {
    this.navItems = [
      {
        label: 'Tableau de bord',
        icon: 'dashboard',
        route: '/admin/dashboard',
        badge: 0
      },
      {
        label: 'Power BI',
        icon: 'chart',
        route: '/admin/statistics',
        badge: 0
      },
      {
        label: 'Prédiction Churn',
        icon: 'users',
        route: '/admin/churn-prediction',
        badge: 0
      }
    ];
  }

  private setupMobileResponsiveness(): void {
    // La sidebar reste toujours visible, mais peut être réduite
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleMediaChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // Sur mobile, on peut commencer en mode réduit si souhaité
      // Mais on ne cache jamais complètement la sidebar
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    handleMediaChange(mediaQuery);
  }

  toggleCollapse(): void {
    this.isCollapsed.update(value => !value);
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  getIcon(iconName: string): string {
    const icons: { [key: string]: string } = {
      dashboard: '<circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path>',
      chart: '<line x1="12" y1="2" x2="12" y2="22"></line><path d="M17 5H9.5a1.5 1.5 0 0 0 0 3h5a1.5 1.5 0 0 1 0 3h-5a1.5 1.5 0 0 0 0 3h7.5"></path>',
      users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
      settings: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m2.12 2.12l4.24 4.24M1 12h6m6 0h6m-16.78 7.78l4.24-4.24m2.12-2.12l4.24-4.24"></path>'
    };
    return icons[iconName] || '';
  }
}
