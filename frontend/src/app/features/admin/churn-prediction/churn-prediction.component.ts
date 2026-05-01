import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ChurnPredictionService, ChurnPredictionResponse } from '../../../core/services/churn-prediction.service';

@Component({
  selector: 'app-churn-prediction',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './churn-prediction.component.html',
  styleUrls: ['./churn-prediction.component.scss']
})
export class ChurnPredictionComponent {
  private fb = inject(FormBuilder);
  private churnService = inject(ChurnPredictionService);
  private snackBar = inject(MatSnackBar);
  
  predictionForm: FormGroup;
  loading = false;
  result: ChurnPredictionResponse | null = null;
  showResult = false;
  
  // Options pour les selects
  segmentOptions = [
    { value: 0, label: 'Postpaye' },
    { value: 1, label: 'Prepaye' },
    { value: 2, label: 'Entreprises' },
    { value: 3, label: 'VIP' }
  ];
  
  typeServiceOptions = [
    { value: 0, label: 'Mobile' },
    { value: 1, label: 'TV' },
    { value: 2, label: 'Internet fixe' },
    { value: 3, label: 'Services financiers' }
  ];
  
  detailServiceOptions = [
    { value: 0, label: 'SMS' },
    { value: 1, label: 'TV numérique bouquet standard' },
    { value: 2, label: 'Forfait internet' },
    { value: 3, label: 'ADSL' },
    { value: 4, label: 'Service bancaire' },
    { value: 5, label: 'Appels' },
    { value: 6, label: 'Fibre' },
    { value: 7, label: 'Paiement' }
  ];
  
  etatCivilOptions = [
    { value: 0, label: 'Célibataire' },
    { value: 1, label: 'Marié(e)' },
    { value: 2, label: 'Divorcé(e)' },
    { value: 3, label: 'Veuf(ve)' }
  ];
  
  constructor() {
    this.predictionForm = this.fb.group({
      nb_reclamation: [0, [Validators.required, Validators.min(0), Validators.max(10)]],
      note_satisfaction: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      segment_client: [0, Validators.required],
      detail_service: [0, Validators.required],
      type_service: [0, Validators.required],
      nb_appels: [0, [Validators.required, Validators.min(0)]],
      etat_civil: [0, Validators.required]
    });
  }
  
  onSubmit(): void {
    if (this.predictionForm.valid) {
      this.loading = true;
      this.showResult = false;
      
      this.churnService.predictChurn(this.predictionForm.value).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            this.result = response;
            this.showResult = true;
            this.snackBar.open('Prédiction effectuée avec succès !', 'Fermer', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
          } else {
            this.snackBar.open('Erreur lors de la prédiction', 'Fermer', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Erreur:', error);
          this.snackBar.open('Erreur de connexion au serveur Python. Assurez-vous qu\'il est démarré.', 'Fermer', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
  
  resetForm(): void {
    this.predictionForm.reset({
      nb_reclamation: 0,
      note_satisfaction: 3,
      segment_client: 0,
      detail_service: 0,
      type_service: 0,
      nb_appels: 0,
      etat_civil: 0
    });
    this.showResult = false;
    this.result = null;
  }
  
  getRisqueClass(): string {
    if (!this.result) return '';
    return `risque-${this.result.couleur}`;
  }
}
