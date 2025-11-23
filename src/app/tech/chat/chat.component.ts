import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { UserService } from '../../services/user.service'; // Pour obtenir l'utilisateur actuel
import { MessagePayload } from '../../classes/message-payload'; 
import { Observable } from 'rxjs';
import { Utilisateur } from '../../classes/utilisateur';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-chat',
  imports: [
    CommonModule,  // Contient NgIf, NgFor, etc.
    FormsModule    // Contient NgModel
  ],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit, OnDestroy {
  
  // Injection des services
   readonly chatService: ChatService = inject(ChatService);
  private readonly userService: UserService = inject(UserService);

  // Observable qui contient l'historique + les messages en temps réel
  public messages$: Observable<MessagePayload[]>; 
  
  public messageContent: string = '';
  public currentUser?: Utilisateur | null;

  constructor() {
    this.messages$ = this.chatService.messages$; // S'abonner au BehaviorSubject du service
  }

  ngOnInit(): void {
    // Récupérer l'utilisateur connecté (pour déterminer si le message est le sien)
    this.currentUser = this.userService.getCurrentUser();
    
    // NOTE: La connexion au chat est initiée dans le UserService.login(). 
    // Si l'utilisateur est déjà connecté (ex: rafraîchissement), on pourrait appeler
    // this.chatService.connect(); ici, mais cela dépend de votre gestion du state.
  }

  /**
   * Envoi le message au ChatService.
   */
  sendMessage(): void {
    if (this.messageContent.trim() && this.chatService.isConnected()) {
      this.chatService.sendMessage(this.messageContent.trim());
      this.messageContent = ''; // Effacer le champ après l'envoi
    }
  }

  /**
   * Vérifie si l'émetteur du message est l'utilisateur connecté.
   * Utilisé pour styliser les bulles de chat.
   */
  isMyMessage(message: MessagePayload): boolean {
    if (!this.currentUser) return false;
    // On utilise l'email comme identifiant unique
    return message.emetteur.email === this.currentUser.email; 
  }

  ngOnDestroy(): void {
    // NOTE: La déconnexion est déjà dans UserService.logout(), 
    // mais si le composant est détruit sans déconnexion complète, 
    // on pourrait appeler this.chatService.disconnect(); ici, si nécessaire.
  }
}