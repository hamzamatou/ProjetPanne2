import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Utilisateur } from '../classes/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private readonly http: HttpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:8081/api/admin';


  getDemandesTechniciens(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(`${this.apiUrl}/demandes-techniciens`);
  }

  accepterTechnicien(id: number): Observable<string> {
    return this.http.post(`${this.apiUrl}/accepter-technicien/${id}`, {}, { responseType: 'text' });
  }

  rejeterTechnicien(id: number): Observable<string> {
    return this.http.post(`${this.apiUrl}/rejeter-technicien/${id}`, {}, { responseType: 'text' });
  }

  creerTechnicien(technicien: Utilisateur): Observable<Utilisateur> {
    const body = {
      nom: technicien.nom,
      prenom: technicien.prenom,
      adresse: technicien.adresse,
      email: technicien.email,
      numeroTel: technicien.numeroTel,
      motDePasse: technicien.motDePasse,
      competence: technicien.competence || '',
    };
    return this.http.post<Utilisateur>(`${this.apiUrl}/creer-technicien`, body);
  }

  getTechnicienById(id: number): Observable<Utilisateur> {
    return this.http.get<Utilisateur>(`${this.apiUrl}/technicien/${id}`);
  }

  getAllTechniciens(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(`${this.apiUrl}/techniciens`);
  }



  getInterventionsPerMonth(): Observable<{ month: string, count: number }[]> {
    return this.http.get<{ month: string, count: number }[]>(`${this.apiUrl}/stats/interventions-per-month`);
  }

  
  getInterventionsByStatus(): Observable<{ [status: string]: number }> {
    return this.http.get<{ [status: string]: number }>(`${this.apiUrl}/stats/interventions-by-status`);
  }

  getInterventionsCountByTechnicien(idTechnicien: number): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/stats/interventions/count/${idTechnicien}`);
  }

  getInterventionsByStatusForTechnicien(idTechnicien: number): Observable<{ [status: string]: number }> {
    return this.http.get<{ [status: string]: number }>(
      `${this.apiUrl}/stats/interventions/status/${idTechnicien}`
    );
  }

  

}
