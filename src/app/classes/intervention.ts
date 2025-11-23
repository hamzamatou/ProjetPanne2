import { Panne } from './panne';
import { Utilisateur } from './utilisateur';

export class Intervention {
  public id?: number;
  public dateCreation: Date;
  public datePlanifiee?: Date | null;
  public statut: string;
  public panne: Panne;
  public technicien: Utilisateur;

  constructor(
    panne: Panne,
    technicien: Utilisateur,
    statut: string,
    dateCreation?: Date,
    datePlanifiee?: Date | null,
    id?: number
  ) {
    this.panne = panne;
    this.technicien = technicien;
    this.statut = statut;
    this.dateCreation = dateCreation || new Date();
    this.datePlanifiee = datePlanifiee || null;
    this.id = id;
  }
}
