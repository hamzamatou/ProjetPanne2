import { Utilisateur } from './utilisateur';
import { Intervention } from './intervention';

export class Panne {
  public id?: number;
  public description: string;
  public naturePanne?: string;
  public dateSignalement: Date;
  public utilisateur?: Utilisateur;      // facultatif pour l'instant
  public diagIa?: { resultat: string };  // objet simplifié
  public intervention?: Intervention;    // relation Intervention

  constructor(description: string) {
    this.description = description;
    this.dateSignalement = new Date(); // date actuelle par défaut
    this.naturePanne = '';            // valeur par défaut
    this.diagIa = undefined;
    this.intervention = undefined;
    this.id = undefined;
    this.utilisateur = undefined;     // pas encore d'utilisateur
  }
}
