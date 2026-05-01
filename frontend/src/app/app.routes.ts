import { Routes } from '@angular/router';
import { AppShellComponent } from './shared/layouts/app-shell/app-shell.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard/admin-dashboard.component';
import { AdminStatisticsComponent } from './features/admin/admin-statistics/admin-statistics.component';
import { ChurnPredictionComponent } from './features/admin/churn-prediction/churn-prediction.component';
import { AdminProfileComponent } from './features/admin/admin-profile/admin-profile.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./features/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
  },
  {
    path: 'admin',
    component: AppShellComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: AdminDashboardComponent,
        data: { title: 'Dashboard' }
      },
      {
        path: 'statistics',
        component: AdminStatisticsComponent,
        data: { title: 'Tableau de bord Power BI' }
      },
      {
        path: 'churn-prediction',
        component: ChurnPredictionComponent,
        data: { title: 'Prédiction Churn' }
      },
      {
        path: 'profile',
        component: AdminProfileComponent,
        data: { title: 'Mon Profil' }
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'auth/login'
  }
];
