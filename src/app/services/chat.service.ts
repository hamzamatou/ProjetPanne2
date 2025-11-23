import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Client, IMessage } from '@stomp/stompjs';
import { Observable, BehaviorSubject, firstValueFrom } from 'rxjs';
import { MessagePayload } from '../classes/message-payload'; 
import SockJS from 'sockjs-client'; // Correction de l'importation pour le constructeur

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  
  // Injection des dépendances
  private readonly http: HttpClient = inject(HttpClient); 
  
  // Clés et URLs
  private readonly API_BASE_URL = 'http://localhost:8081'; 
  private readonly WEBSOCKET_ENDPOINT = this.API_BASE_URL + '/ws-exchange'; 
  private readonly TOPIC_URL = '/topic/techniciens'; 
  private readonly APP_SEND_URL = '/app/chat'; 
  private readonly HISTORY_URL = this.API_BASE_URL + '/api/technicien/messages/history'; 
  
  // Clé pour lire le Token JWT (doit correspondre à UserService.tokenKey)
  private readonly TOKEN_KEY = 'authToken'; 

  private stompClient: Client;
  private messagesSubject = new BehaviorSubject<MessagePayload[]>([]); 
  public messages$: Observable<MessagePayload[]> = this.messagesSubject.asObservable();

  constructor() {
    this.stompClient = new Client({
      webSocketFactory: () => new SockJS(this.WEBSOCKET_ENDPOINT) as WebSocket, 
      reconnectDelay: 5000,
    });
  }

  // ------------------------- [ UTILITAIRE JWT ] -------------------------
  
  /**
   * Récupère le jeton JWT de l'utilisateur connecté pour les requêtes HTTP/WS.
   */
  private getAuthHeaders(): HttpHeaders {
    // Lecture directe du token pour éviter les erreurs de parsing d'objet JSON.
    const token = localStorage.getItem(this.TOKEN_KEY); 

    if (!token) {
        // Lance une erreur si le token est manquant (nécessaire pour l'authentification)
        throw new Error("JWT token not found in localStorage (key: " + this.TOKEN_KEY + ").");
    }
    return new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });
  }

  // ------------------------- [ CONNEXION ET GESTION WS ] -------------------------

  /**
   * Tente d'établir la connexion WebSocket.
   */
  public connect(): void {
  if (this.stompClient.connected) {
    console.log('ChatService: Déjà connecté.');
    return;
  }

  // Récupération du token
  const token = localStorage.getItem('token');

  // Envoi du token dans les headers STOMP
  this.stompClient.connectHeaders = {
    Authorization: 'Bearer ' + token
  };

  this.stompClient.onConnect = (frame) => {
    console.log('ChatService: ✅ Connexion STOMP établie.');
    this.loadHistory(); 

    // S'abonner au topic public
    this.stompClient.subscribe(this.TOPIC_URL, this.onMessageReceived.bind(this));
  };

  this.stompClient.onStompError = (frame) => {
    console.error('ChatService: ❌ Erreur STOMP/WebSocket:', frame);
  };

  this.stompClient.activate();
}

  
  /**
   * Indique si le client STOMP est actuellement connecté.
   */
  public isConnected(): boolean {
    return this.stompClient && this.stompClient.connected;
  }

  /**
   * Gère la réception d'un message du serveur WebSocket.
   */
  private onMessageReceived(message: IMessage): void {
    if (message.body) {
      try {
        const payload: MessagePayload = JSON.parse(message.body);
        const currentMessages = this.messagesSubject.value;
        // Ajoute le nouveau message à la liste existante
        this.messagesSubject.next([...currentMessages, payload]);
      } catch (e) {
        console.error('ChatService: Erreur de parsing du message reçu:', e);
      }
    }
  }
  
  /**
   * Envoie un nouveau message au serveur via STOMP.
   */
  public sendMessage(content: string): void {
    if (this.isConnected()) {
      this.stompClient.publish({ 
        destination: this.APP_SEND_URL,
        body: JSON.stringify({ contenu: content }) // Assurez-vous d'envoyer un objet JSON attendu par Spring
      });
    } else {
      console.error('ChatService: Envoi impossible, client STOMP déconnecté.');
    }
  }


  // ------------------------- [ REQUÊTE HISTORIQUE (REST) ] -------------------------

  /**
   * Charge l'historique des messages via une requête REST sécurisée.
   */
  private async loadHistory(): Promise<void> {
      try {
          // Utilisation de getAuthHeaders pour l'authentification REST
          const options = { headers: this.getAuthHeaders() }; 
          
          const history = await firstValueFrom(
              this.http.get<MessagePayload[]>(this.HISTORY_URL, options)
          );
          this.messagesSubject.next(history);
      } catch (error) {
          console.error("ChatService: Erreur lors du chargement de l'historique :", error);
          this.messagesSubject.next([]); // Réinitialise la liste en cas d'échec
      }
  }

  /**
   * Ferme la connexion WebSocket.
   */
  public disconnect(): void {
    if (this.stompClient.connected) {
      this.stompClient.deactivate();
      console.log('ChatService: Connexion WS fermée.');
    }
  }
}