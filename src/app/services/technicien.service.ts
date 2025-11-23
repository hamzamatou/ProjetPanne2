import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Utilisateur } from '../classes/utilisateur';
import { Intervention } from '../classes/intervention';

@Injectable({
  providedIn: 'root'
})
export class TechnicienService {
  private readonly http: HttpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:8081/api/technicien'; 

  private getAuthHeaders(): HttpHeaders {
    const user = JSON.parse(localStorage.getItem('user')!);
    return new HttpHeaders({
      'Authorization': 'Bearer ' + user.token
    });
  }

  // Demande de rejoindre en tant que technicien
 demandeDeRejoindre(technicien: Utilisateur): Observable<any> {
    const params = new HttpParams()
      .set('nom', technicien.nom)
      .set('prenom', technicien.prenom)
      .set('adresse', technicien.adresse)
      .set('email', technicien.email)
      .set('numeroTel', technicien.numeroTel)
      .set('competence', technicien.competence || '');

    // On n'ajoute PAS de headers ici
    return this.http.post(`${this.baseUrl}/demande`, {}, { params });
  }


  getAllTechniciens(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(`${this.baseUrl}`, { headers: this.getAuthHeaders() });
  }

  confirmerIntervention(id: number, dateIntervention: string): Observable<any> {
    const params = new HttpParams().set('dateIntervention', dateIntervention);
    return this.http.put(`${this.baseUrl}/interventions/${id}/confirmer`, {}, { headers: this.getAuthHeaders(), params });
  }

  cloturerIntervention(id: number): Observable<Intervention> {
    return this.http.put<Intervention>(
      `${this.baseUrl}/interventions/${id}/cloturer`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }

  annulerIntervention(id: number): Observable<Intervention> {
    return this.http.put<Intervention>(
      `${this.baseUrl}/interventions/${id}/annuler`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }

  getInterventionsByStatus(statut?: string): Observable<Intervention[]> {
    const params = statut ? new HttpParams().set('statut', statut) : undefined;
    return this.http.get<Intervention[]>(
      `${this.baseUrl}/interventions`,
      { headers: this.getAuthHeaders(), params }
    );
  }

  getInterventionsEnAttente(technicienId: number): Observable<Intervention[]> {
    return this.http.get<Intervention[]>(
      `${this.baseUrl}/interventions/en-attente/${technicienId}`,
      { headers: this.getAuthHeaders() }
    );
  }

  getInterventionsDuJour(technicienId: number): Observable<Intervention[]> {
    return this.http.get<Intervention[]>(
      `${this.baseUrl}/technicien/${technicienId}/planning`,
      { headers: this.getAuthHeaders() }
    );
  }

  demarrerIntervention(interventionId: number): Observable<Intervention> {
    return this.http.put<Intervention>(
      `${this.baseUrl}/interventions/${interventionId}/demarrer`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }

  marquerClientAbsent(interventionId: number): Observable<Intervention> {
    return this.http.put<Intervention>(
      `${this.baseUrl}/interventions/${interventionId}/absent`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }

  getInterventionsEnCoursByTechnicien(technicienId: number): Observable<Intervention[]> {
    return this.http.get<Intervention[]>(
      `${this.baseUrl}/${technicienId}/interventions-en-cours`,
      { headers: this.getAuthHeaders() }
    );
  }
 getInterventionsParDate(technicienId: number, date: Date): Observable<Intervention[]> {
  const formattedDate = date.toISOString().split('T')[0]; // yyyy-MM-dd
  const params = new HttpParams().set('date', formattedDate);

  return this.http.get<Intervention[]>(
    `${this.baseUrl}/interventions/${technicienId}/par-date`,
    { headers: this.getAuthHeaders(), params }
  );
}



}
