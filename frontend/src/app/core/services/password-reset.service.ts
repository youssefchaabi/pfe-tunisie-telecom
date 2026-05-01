import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface MessageResponse {
  message: string;
}

export interface ValidationResponse {
  valid: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class PasswordResetService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/auth';

  /**
   * Demande de réinitialisation de mot de passe
   */
  forgotPassword(email: string): Observable<MessageResponse> {
    console.log('Service: Envoi vers', `${this.apiUrl}/forgot-password`);
    return this.http.post<MessageResponse>(`${this.apiUrl}/forgot-password`, { email });
  }

  /**
   * Valide un token de réinitialisation
   */
  validateResetToken(token: string): Observable<ValidationResponse> {
    return this.http.get<ValidationResponse>(`${this.apiUrl}/validate-reset-token`, {
      params: { token }
    });
  }

  /**
   * Réinitialise le mot de passe
   */
  resetPassword(token: string, newPassword: string): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.apiUrl}/reset-password`, {
      token,
      newPassword
    });
  }
}
