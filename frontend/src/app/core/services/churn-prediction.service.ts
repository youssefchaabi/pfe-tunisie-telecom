import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChurnPredictionRequest {
  nb_reclamation: number;
  note_satisfaction: number;
  segment_client: number;
  detail_service: number;
  type_service: number;
  nb_appels: number;
  etat_civil: number;
}

export interface ChurnPredictionResponse {
  success: boolean;
  prediction: number;
  statut: string;
  proba_churn: number;
  proba_non_churn: number;
  risque: string;
  couleur: string;
  interpretation: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChurnPredictionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api';

  predictChurn(data: ChurnPredictionRequest): Observable<ChurnPredictionResponse> {
    return this.http.post<ChurnPredictionResponse>(`${this.apiUrl}/predict-churn`, data);
  }

  checkHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`);
  }
}
