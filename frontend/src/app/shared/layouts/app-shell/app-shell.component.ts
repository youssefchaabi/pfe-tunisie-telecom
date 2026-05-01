import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="app-container">
      <!-- Sidebar -->
      <app-sidebar></app-sidebar>

      <!-- Main Content Area -->
      <div class="main-wrapper">
        <!-- Header -->
        <app-header></app-header>

        <!-- Main Content -->
        <main class="main-content" role="main">
          <router-outlet></router-outlet>
        </main>

        <!-- Footer -->
        <footer class="app-footer" role="contentinfo">
          <div class="footer-content">
            <div class="footer-section">
              <p class="footer-copyright">
                &copy; 2024 Tunisie Télécom. Tous droits réservés.
              </p>
            </div>
            <div class="footer-section">
              <nav class="footer-links" role="navigation" aria-label="Footer navigation">
                <a href="#" class="footer-link">Politique de confidentialité</a>
                <span class="footer-divider">•</span>
                <a href="#" class="footer-link">Conditions d'utilisation</a>
                <span class="footer-divider">•</span>
                <a href="#" class="footer-link">Support</a>
              </nav>
            </div>
            <div class="footer-section">
              <p class="footer-version">v1.0.0</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --sidebar-width: 260px;
      --sidebar-width-collapsed: 70px;
      --header-height: 64px;
      --footer-height: 80px;
    }

    .app-container {
      display: grid;
      grid-template-columns: var(--sidebar-width) 1fr;
      grid-template-rows: auto;
      min-height: 100vh;
      background-color: var(--color-gray-50);
      transition: grid-template-columns 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      @media (max-width: 767px) {
        grid-template-columns: var(--sidebar-width-collapsed) 1fr;
      }
    }

    .main-wrapper {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-rows: var(--header-height) 1fr auto;
      min-height: 100vh;
      overflow: hidden;
    }

    .main-content {
      grid-column: 1;
      grid-row: 2;
      overflow-y: auto;
      overflow-x: hidden;
      background-color: var(--color-gray-50);
      animation: fadeIn 300ms ease-out;
    }

    .app-footer {
      grid-column: 1;
      grid-row: 3;
      background-color: var(--color-white);
      border-top: 1px solid var(--color-gray-200);
      padding: var(--spacing-6) var(--spacing-4);

      @media (min-width: 768px) {
        padding: var(--spacing-6);
      }

      @media (min-width: 1024px) {
        padding: var(--spacing-6) var(--spacing-8);
      }
    }

    .footer-content {
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-4);
      align-items: center;
      justify-content: space-between;

      @media (min-width: 768px) {
        flex-direction: row;
        gap: var(--spacing-8);
      }
    }

    .footer-section {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-2);
      flex: 1;

      @media (max-width: 767px) {
        flex: 1 0 100%;
        justify-content: center;
      }
    }

    .footer-copyright {
      font-size: var(--font-size-sm);
      color: var(--color-gray-600);
      margin: 0;
      text-align: center;

      @media (max-width: 767px) {
        font-size: var(--font-size-xs);
      }
    }

    .footer-links {
      display: flex;
      align-items: center;
      gap: var(--spacing-3);
      flex-wrap: wrap;
      justify-content: center;
    }

    .footer-link {
      font-size: var(--font-size-sm);
      color: var(--color-primary);
      text-decoration: none;
      transition: color var(--transition-base);
      white-space: nowrap;

      &:hover {
        color: var(--color-primary-light);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }

      @media (max-width: 767px) {
        font-size: var(--font-size-xs);
      }
    }

    .footer-divider {
      color: var(--color-gray-300);
    }

    .footer-version {
      font-size: var(--font-size-sm);
      color: var(--color-gray-500);
      margin: 0;
      text-align: center;

      @media (max-width: 767px) {
        font-size: var(--font-size-xs);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    /* Scrollbar styling for main content */
    .main-content::-webkit-scrollbar {
      width: 8px;
    }

    .main-content::-webkit-scrollbar-track {
      background: var(--color-gray-100);
    }

    .main-content::-webkit-scrollbar-thumb {
      background: var(--color-gray-400);
      border-radius: var(--radius-full);

      &:hover {
        background: var(--color-gray-500);
      }
    }
  `]
})
export class AppShellComponent implements OnInit {
  ngOnInit(): void {
    this.setupResponsiveness();
  }

  private setupResponsiveness(): void {
    // Handle window resize for responsive adjustments
    window.addEventListener('resize', () => {
      this.updateGridLayout();
    });
  }

  private updateGridLayout(): void {
    // Additional responsive logic can be added here
    const isMobile = window.innerWidth <= 767;
    // Handle mobile-specific adjustments
  }
}
