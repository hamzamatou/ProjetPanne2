import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { Utilisateur } from '../../classes/utilisateur';

@Component({
  selector: 'app-creercomptetech',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './creercomptetech.component.html',
  styleUrls: ['./creercomptetech.component.css']
})
export class CreercomptetechComponent implements OnInit {

  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly adminService: AdminService = inject(AdminService);

  technicienForm!: FormGroup;
  message = '';

  ngOnInit(): void {
    this.technicienForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      adresse: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      numeroTel: ['', Validators.required],
      motDePasse: ['', Validators.required],
      competence: ['', Validators.required]
    });

    const tech: Utilisateur = history.state.technicien;
    if (tech) {
      this.technicienForm.patchValue({
        nom: tech.nom,
        prenom: tech.prenom,
        adresse: tech.adresse,
        email: tech.email,
        numeroTel: tech.numeroTel,
        competence: tech.competence
      });
    }
  }
  
  onSubmit(): void {
    if (this.technicienForm.valid) {
      const technicien: Utilisateur = this.technicienForm.value;
      this.adminService.creerTechnicien(technicien).subscribe({
        next: () => {
          this.message = 'Technicien créé avec succès !';
          this.technicienForm.reset();
        },
        error: err => {
          console.error('Erreur création technicien :', err);
          this.message = 'Erreur lors de la création du compte technicien';
        }
      });
    } else {
      this.message = 'Veuillez remplir tous les champs correctement.';
    }
  }
}
