import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Utilisateur } from '../classes/utilisateur';
import { ChatService } from './chat.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly chatService: ChatService = inject(ChatService);
  private apiUrl = 'http://localhost:8081/api/utilisateur';
  private tokenKey = 'authToken';
  private userKey = 'authUser';

  /**
   * Créer un compte utilisateur
   */
  createUser(user: Utilisateur): Observable<any> {
    return this.http.post(`${this.apiUrl}/creer-compte`, user);
  }

  /**
   * Login utilisateur
   */
  login(email: string, motDePasse: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, motDePasse })
      .pipe(
        tap(res => {
          // Stocker le token et infos utilisateur
          localStorage.setItem(this.tokenKey, res.token);
          localStorage.setItem(this.userKey, JSON.stringify(res));
          this.chatService.connect();
        })
      );
  }

  /**
   * Logout utilisateur
   */
  logout(): void {
    this.chatService.disconnect();
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  /**
   * Récupérer le token JWT pour l'utiliser dans les headers
   */
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  /**
   * Récupérer l'utilisateur connecté
   */
  getCurrentUser(): any {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  /**
   * Créer une intervention à partir d'une panne et d'un technicien
   */
  creerIntervention(panneId: number, technicienId: number): Observable<any> {
    const body = { panneId, technicienId };
    console.log('Création intervention:', body);
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken() || ''}`
    });
    return this.http.post(`${this.apiUrl}/interventions`, body, { headers });
  }
}
