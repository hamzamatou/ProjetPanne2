import { Utilisateur } from "./utilisateur";

export interface MessagePayload {
  id: number;
  contenu: string;
  emetteur: Utilisateur;
  timestamp: string; 
}