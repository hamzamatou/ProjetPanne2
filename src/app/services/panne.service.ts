import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Panne } from '../classes/panne';


@Injectable({
  providedIn: 'root'
})
export class PanneService {
  private readonly http: HttpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:8081/api/pannes';

  // Stocke l'email et le mot de passe de l'utilisateur connecté
  private credentials: { email: string; motDePasse: string } | null = null;

  setCredentials(email: string, motDePasse: string) {
    this.credentials = { email, motDePasse };
  }

 getAuthHeaders(): { headers?: HttpHeaders } {
  const token = localStorage.getItem('token');

  if (token) {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      })
    };
  }

  // Pas authentifié → pas de headers, mais PAS d'erreur !!!
  return {};
}

 creerPanne(description: string): Observable<Panne> {
  const newPanne = { description };
  return this.http.post<Panne>(this.baseUrl, newPanne, this.getAuthHeaders());
}
}
