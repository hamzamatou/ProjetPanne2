import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Utilisateur } from '../classes/utilisateur';

@Component({
  selector: 'app-create-user',
  imports:[ReactiveFormsModule,NgClass,NgIf],
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent implements OnInit {
  userForm!: FormGroup;
  message: string = '';
  messageType: 'success' | 'error' = 'success';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      adresse: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      numeroTel: ['', Validators.required],
      motDePasse: ['', Validators.required],
    });
  }

  onSubmit() {
  if (this.userForm.valid) {
    // Créer un Utilisateur avec le constructeur
    const user = new Utilisateur(
      this.userForm.value.nom,
      this.userForm.value.prenom,
      this.userForm.value.adresse,
      this.userForm.value.email,
      this.userForm.value.numeroTel,
      this.userForm.value.motDePasse
      // role, id, validation et competence sont optionnels
    );

    this.userService.createUser(user).subscribe(
      () => {
        this.message = 'Utilisateur créé avec succès !';
        this.messageType = 'success';
        this.userForm.reset();

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      (err) => {
        console.error(err);
        this.message = err.error?.message || 'Erreur lors de la création de l’utilisateur.';
        this.messageType = 'error';
      }
    );
  }
  }}