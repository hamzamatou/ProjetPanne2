export class Utilisateur {
  public id?: number;
  public nom: string;
  public prenom: string;
  public adresse: string;
  public email: string;
  public numeroTel: string;
  public motDePasse: string;
  public validation?: boolean;
  public competence?: string;
  public role?: string;

  constructor(
    nom: string,
    prenom: string,
    adresse: string,
    email: string,
    numeroTel: string,
    motDePasse: string,
    role?: string,          // optionnel
    id?: number,            // optionnel
    validation?: boolean,   // optionnel
    competence?: string     // optionnel
  ) {
    this.nom = nom;
    this.prenom = prenom;
    this.adresse = adresse;
    this.email = email;
    this.numeroTel = numeroTel;
    this.motDePasse = motDePasse;
    this.role = role;
    this.id = id;
    this.validation = validation;
    this.competence = competence;
  }
}
