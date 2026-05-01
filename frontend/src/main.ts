import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';
import { authInterceptor } from './app/core/interceptors/auth.interceptor';

/**
 * HTTP Interceptors
 */
const httpInterceptors = [authInterceptor];

/**
 * Bootstrap Application
 */
bootstrapApplication(AppComponent, {
  providers: [
    // Router
    provideRouter(routes),

    // Animations
    provideAnimations(),

    // HTTP Client
    provideHttpClient(
      withInterceptors(httpInterceptors as any)
    ),

    // Environment
    { provide: 'environment', useValue: environment }
  ]
}).catch(err => {
  console.error('Application bootstrap error:', err);
  // Display user-friendly error message
  const root = document.querySelector('app-root');
  if (root) {
    root.innerHTML = `
      <div style="
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        background: linear-gradient(135deg, #6b21a8 0%, #581c87 100%);
        color: white;
        font-family: 'Plus Jakarta Sans', sans-serif;
        text-align: center;
        padding: 20px;
      ">
        <div>
          <h1 style="font-size: 24px; margin-bottom: 16px;">Erreur de Chargement</h1>
          <p style="font-size: 16px; margin-bottom: 16px;">
            Une erreur s'est produite lors du chargement de l'application.
          </p>
          <p style="font-size: 14px; opacity: 0.8;">
            Veuillez rafraîchir la page ou contacter le support.
          </p>
          <button 
            onclick="location.reload()"
            style="
              margin-top: 20px;
              padding: 10px 20px;
              background: white;
              color: #6b21a8;
              border: none;
              border-radius: 8px;
              font-weight: 600;
              cursor: pointer;
              font-size: 14px;
            "
          >
            Rafraîchir la Page
          </button>
        </div>
      </div>
    `;
  }
});
