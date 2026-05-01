import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-content">
        <!-- Left Section -->
        <div class="header-left">
          <button 
            class="back-btn"
            (click)="goToDashboard()"
            [attr.aria-label]="'Retour au dashboard'"
            title="Retour au dashboard">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <h1 class="header-title">Administration</h1>
        </div>

        <!-- Right Section -->
        <div class="header-right">
          <!-- Notifications -->
          <div class="notification-container">
            <button 
              class="notification-btn"
              (click)="toggleNotifications()"
              [attr.aria-label]="'Notifications'"
              [attr.aria-expanded]="isNotificationsOpen()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              <span class="notification-badge" *ngIf="notificationCount > 0">{{ notificationCount }}</span>
            </button>

            <!-- Notifications Dropdown -->
            <div 
              class="notification-dropdown"
              *ngIf="isNotificationsOpen()"
              [@slideDown]
              role="region"
              [attr.aria-label]="'Notifications panel'">
              <div class="dropdown-header">
                <h3>Notifications</h3>
                <button 
                  class="close-btn"
                  (click)="toggleNotifications()"
                  [attr.aria-label]="'Close notifications'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
              <div class="notification-list">
                <div class="notification-item" *ngFor="let notif of notifications">
                  <div class="notification-icon" [class]="'icon-' + notif.type">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <div class="notification-content">
                    <p class="notification-title">{{ notif.title }}</p>
                    <p class="notification-time">{{ notif.time }}</p>
                  </div>
                </div>
              </div>
              <div class="dropdown-footer">
                <a href="#" class="view-all">Voir toutes les notifications</a>
              </div>
            </div>
          </div>

          <!-- Profile Dropdown -->
          <div class="profile-container">
            <button 
              class="profile-btn"
              (click)="toggleProfile()"
              [attr.aria-label]="'User profile'"
              [attr.aria-expanded]="isProfileOpen()">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" 
                alt="User avatar"
                class="avatar">
              <span class="profile-name hidden-mobile">{{ userName }}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="chevron">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <!-- Profile Dropdown Menu -->
            <div 
              class="profile-dropdown"
              *ngIf="isProfileOpen()"
              [@slideDown]
              role="region"
              [attr.aria-label]="'User menu'">
              <div class="profile-header">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" 
                  alt="User avatar"
                  class="avatar-large">
                <div class="profile-info">
                  <p class="profile-name-full">{{ userName }}</p>
                  <p class="profile-role">{{ userRole }}</p>
                  <p class="profile-email">{{ userEmail }}</p>
                </div>
              </div>

              <div class="profile-divider"></div>

              <nav class="profile-menu" role="navigation">
                <button class="profile-menu-item" (click)="handleProfileAction('profile', $event)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>Mon profil</span>
                </button>
                <button class="profile-menu-item" (click)="handleProfileAction('dashboard', $event)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 6v6l4 2"></path>
                  </svg>
                  <span>Dashboard Utilisateur</span>
                </button>
              </nav>

              <div class="profile-divider"></div>

              <button 
                class="profile-menu-item logout"
                (click)="handleProfileAction('logout', $event)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host {
      --header-height: 64px;
      --header-bg: var(--color-white);
      --header-border: var(--color-gray-200);
    }

    .header {
      position: sticky;
      top: 0;
      height: var(--header-height);
      background-color: var(--header-bg);
      border-bottom: 1px solid var(--header-border);
      box-shadow: var(--shadow-sm);
      z-index: var(--z-sticky);
    }

    .header-content {
      height: 100%;
      padding: 0 var(--spacing-4);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--spacing-6);

      @media (min-width: 768px) {
        padding: 0 var(--spacing-6);
      }

      @media (min-width: 1024px) {
        padding: 0 var(--spacing-8);
      }
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: var(--spacing-4);
      flex: 1;
    }

    .menu-btn {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background-color: var(--color-gray-100);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gray-700);
      transition: all var(--transition-base);

      &:hover {
        background-color: var(--color-gray-200);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }

    .back-btn {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      transition: all var(--transition-base);
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      }

      &:active {
        transform: translateY(0);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }

    .header-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-gray-900);
      margin: 0;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: var(--spacing-4);
    }

    /* Notifications */
    .notification-container {
      position: relative;
    }

    .notification-btn {
      position: relative;
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background-color: var(--color-gray-100);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gray-700);
      transition: all var(--transition-base);

      &:hover {
        background-color: var(--color-gray-200);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }

    .notification-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      min-width: 20px;
      height: 20px;
      padding: 0 var(--spacing-1);
      background-color: var(--color-secondary);
      color: var(--color-white);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-bold);
      display: flex;
      align-items: center;
      justify-content: center;
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .notification-dropdown {
      position: absolute;
      top: calc(100% + var(--spacing-2));
      right: 0;
      width: 360px;
      background-color: var(--color-white);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      z-index: var(--z-dropdown);
      overflow: hidden;

      @media (max-width: 480px) {
        width: calc(100vw - var(--spacing-4));
        right: auto;
        left: var(--spacing-2);
      }
    }

    .dropdown-header {
      padding: var(--spacing-4);
      border-bottom: 1px solid var(--color-gray-200);
      display: flex;
      align-items: center;
      justify-content: space-between;

      h3 {
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-semibold);
        margin: 0;
      }
    }

    .close-btn {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-md);
      background-color: transparent;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gray-500);
      transition: all var(--transition-base);

      &:hover {
        background-color: var(--color-gray-100);
        color: var(--color-gray-700);
      }

      svg {
        width: 18px;
        height: 18px;
      }
    }

    .notification-list {
      max-height: 400px;
      overflow-y: auto;
    }

    .notification-item {
      padding: var(--spacing-4);
      border-bottom: 1px solid var(--color-gray-100);
      display: flex;
      gap: var(--spacing-3);
      cursor: pointer;
      transition: background-color var(--transition-base);

      &:hover {
        background-color: var(--color-gray-50);
      }

      &:last-child {
        border-bottom: none;
      }
    }

    .notification-icon {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      svg {
        width: 20px;
        height: 20px;
      }

      &.icon-info {
        background-color: var(--color-accent-lighter);
        color: var(--color-accent);
      }

      &.icon-warning {
        background-color: rgba(245, 158, 11, 0.1);
        color: var(--color-warning);
      }

      &.icon-success {
        background-color: rgba(16, 185, 129, 0.1);
        color: var(--color-success);
      }
    }

    .notification-content {
      flex: 1;
      min-width: 0;
    }

    .notification-title {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-gray-900);
      margin: 0 0 var(--spacing-1) 0;
    }

    .notification-time {
      font-size: var(--font-size-xs);
      color: var(--color-gray-500);
      margin: 0;
    }

    .dropdown-footer {
      padding: var(--spacing-3) var(--spacing-4);
      border-top: 1px solid var(--color-gray-200);
      text-align: center;

      .view-all {
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-semibold);
        color: var(--color-primary);
        text-decoration: none;
        transition: color var(--transition-base);

        &:hover {
          color: var(--color-primary-light);
        }
      }
    }

    /* Profile */
    .profile-container {
      position: relative;
    }

    .profile-btn {
      display: flex;
      align-items: center;
      gap: var(--spacing-2);
      padding: var(--spacing-2) var(--spacing-3);
      border-radius: var(--radius-md);
      background-color: var(--color-gray-100);
      border: none;
      cursor: pointer;
      transition: all var(--transition-base);

      &:hover {
        background-color: var(--color-gray-200);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }
    }

    .avatar {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-full);
      object-fit: cover;
    }

    .profile-name {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-gray-900);
    }

    .chevron {
      width: 16px;
      height: 16px;
      color: var(--color-gray-500);
      transition: transform var(--transition-base);
    }

    .profile-dropdown {
      position: absolute;
      top: calc(100% + var(--spacing-2));
      right: 0;
      width: 320px;
      background-color: var(--color-white);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      z-index: var(--z-dropdown);
      overflow: hidden;

      @media (max-width: 480px) {
        width: calc(100vw - var(--spacing-4));
        right: auto;
        left: var(--spacing-2);
      }
    }

    .profile-header {
      padding: var(--spacing-4);
      display: flex;
      gap: var(--spacing-3);
      align-items: flex-start;
    }

    .avatar-large {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-lg);
      object-fit: cover;
      flex-shrink: 0;
    }

    .profile-info {
      flex: 1;
      min-width: 0;
    }

    .profile-name-full {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-gray-900);
      margin: 0 0 var(--spacing-1) 0;
    }

    .profile-role {
      font-size: var(--font-size-xs);
      color: var(--color-primary);
      font-weight: var(--font-weight-medium);
      margin: 0 0 var(--spacing-1) 0;
    }

    .profile-email {
      font-size: var(--font-size-xs);
      color: var(--color-gray-500);
      margin: 0;
      word-break: break-all;
    }

    .profile-divider {
      height: 1px;
      background-color: var(--color-gray-200);
    }

    .profile-menu {
      display: flex;
      flex-direction: column;
    }

    .profile-menu-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-3);
      padding: var(--spacing-3) var(--spacing-4);
      color: var(--color-gray-700);
      text-decoration: none;
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      background: none;
      border: none;
      cursor: pointer;
      transition: all var(--transition-base);
      width: 100%;
      text-align: left;

      &:hover {
        background-color: var(--color-gray-50);
        color: var(--color-primary);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }

      svg {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
      }

      &.logout {
        color: var(--color-error);

        &:hover {
          background-color: rgba(239, 68, 68, 0.1);
        }
      }
    }

    /* Animations */
    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `],
  animations: [
    trigger('slideDown', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-8px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-8px)' }))
      ])
    ])
  ]
})
export class HeaderComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  isNotificationsOpen = signal(false);
  isProfileOpen = signal(false);
  isMobileMenuOpen = signal(false);
  notificationCount = 3;
  
  // Données utilisateur
  currentUser = this.authService.currentUser;
  userName = 'Admin';
  userRole = 'Administrateur';
  userEmail = 'admin@tunisie-telecom.tn';
  
  notifications = [
    {
      title: '3 alertes churn détectées',
      time: 'Il y a 5 minutes',
      type: 'warning'
    },
    {
      title: 'Rapport mensuel généré',
      time: 'Il y a 1 heure',
      type: 'success'
    },
    {
      title: 'Mise à jour système disponible',
      time: 'Il y a 2 heures',
      type: 'info'
    }
  ];

  ngOnInit(): void {
    this.setupClickOutsideListener();
    this.loadUserData();
  }
  
  private loadUserData(): void {
    const user = this.currentUser();
    if (user) {
      this.userName = `${user.firstName} ${user.lastName}` || 'Admin';
      this.userRole = user.role === 'ADMIN' ? 'Administrateur' : 'Utilisateur';
      this.userEmail = user.email || 'admin@tunisie-telecom.tn';
    }
  }

  private setupClickOutsideListener(): void {
    document.addEventListener('click', (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.notification-container')) {
        this.isNotificationsOpen.set(false);
      }
      if (!target.closest('.profile-container')) {
        this.isProfileOpen.set(false);
      }
    });
  }

  toggleNotifications(): void {
    this.isNotificationsOpen.update(value => !value);
    this.isProfileOpen.set(false);
  }

  toggleProfile(): void {
    this.isProfileOpen.update(value => !value);
    this.isNotificationsOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(value => !value);
  }

  handleProfileAction(action: string, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isProfileOpen.set(false);

    switch (action) {
      case 'profile':
        // Naviguer vers le profil utilisateur
        this.router.navigate(['/admin/profile']);
        break;
      case 'dashboard':
        // Naviguer vers le dashboard principal
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'logout':
        // Déconnexion
        this.authService.logout();
        break;
    }
  }

  goToDashboard(): void {
    this.router.navigate(['/admin/dashboard']);
  }
}
