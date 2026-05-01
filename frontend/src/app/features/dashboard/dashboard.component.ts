import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../core/services/auth.service';
import { EditProfileDialogComponent } from './edit-profile-dialog/edit-profile-dialog.component';
import { ChangePasswordDialogComponent } from './change-password-dialog/change-password-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatMenuModule,
    MatDialogModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  authService = inject(AuthService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  
  get isAdmin(): boolean {
    return this.authService.currentUser()?.role === 'ADMIN';
  }
  
  goToAdminDashboard(): void {
    this.router.navigate(['/admin']);
  }
  
  openEditProfile(): void {
    const dialogRef = this.dialog.open(EditProfileDialogComponent, {
      width: '600px',
      maxWidth: '95vw',
      data: { user: this.authService.currentUser() },
      panelClass: 'custom-dialog-container',
      autoFocus: false,
      restoreFocus: false
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Profil mis à jour:', result);
      }
    });
  }
  
  openChangePassword(): void {
    const dialogRef = this.dialog.open(ChangePasswordDialogComponent, {
      width: '550px',
      maxWidth: '95vw',
      panelClass: 'custom-dialog-container',
      autoFocus: false,
      restoreFocus: false
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Mot de passe changé avec succès');
      }
    });
  }
  
  logout(): void {
    this.authService.logout();
  }
}
