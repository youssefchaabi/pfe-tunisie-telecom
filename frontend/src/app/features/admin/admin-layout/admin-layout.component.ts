import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';
import { AuthService } from '../../../core/services/auth.service';
import { filter } from 'rxjs';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    MatTooltipModule,
    MatBadgeModule
  ],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {
  authService = inject(AuthService);
  private router = inject(Router);
  
  sidenavOpened = true;
  currentRoute = '';
  
  menuItems: MenuItem[] = [
    { label: 'Tableau de bord', icon: 'dashboard', route: '/admin/statistics' },
    { label: 'Prédiction Churn', icon: 'psychology', route: '/admin/churn-prediction' }
  ];
  
  constructor() {
    // Suivre les changements de route
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });
    
    this.currentRoute = this.router.url;
  }
  
  isActive(route: string): boolean {
    if (route === '/admin') {
      return this.currentRoute === '/admin';
    }
    return this.currentRoute.startsWith(route);
  }
  
  toggleSidenav(): void {
    this.sidenavOpened = !this.sidenavOpened;
  }
  
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
  
  goToUserDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
  
  goToProfile(): void {
    this.router.navigate(['/admin/profile']);
  }
  
  logout(): void {
    this.authService.logout();
  }
  
  getCurrentPageTitle(): string {
    const route = this.currentRoute;
    if (route === '/admin' || route === '/admin/') return 'Accueil';
    if (route.includes('/admin/statistics')) return 'Tableau de bord Power BI';
    if (route.includes('/admin/churn-prediction')) return 'Prédiction Churn';
    if (route.includes('/admin/profile')) return 'Mon profil';
    return 'Admin';
  }
  
  get currentYear(): number {
    return new Date().getFullYear();
  }
}
