import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TechnicienService } from '../../services/technicien.service';

@Component({
  selector: 'app-demandetech',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './demandetech.component.html',
  styleUrl: './demandetech.component.css'
})
export class DemandetechComponent {
  technicienForm!: FormGroup;
  message = '';

  constructor(private fb: FormBuilder, private technicienService: TechnicienService) {}

  ngOnInit(): void {
    this.technicienForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      adresse: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      numeroTel: ['', Validators.required],
      competence: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.technicienForm.valid) {
      const technicien = this.technicienForm.value;
      console.log("🔧 Données envoyées :", technicien);

      this.technicienService.demandeDeRejoindre(technicien).subscribe({
        next: () => {
          this.message = 'Demande envoyée avec succès. En attente de validation par l’administrateur.';
          this.technicienForm.reset();
        },
        error: (err) => {
          console.error("Erreur lors de la création du technicien :", err);
          this.message = ' Une erreur est survenue lors de l’envoi de la demande.';
        }
      });
    } else {
      this.message = ' Veuillez remplir tous les champs correctement.';
    }
  }

}
