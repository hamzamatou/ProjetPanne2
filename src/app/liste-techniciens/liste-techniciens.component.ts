import { Component, OnInit, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TechnicienService } from '../services/technicien.service';
import { UserService } from '../services/user.service';
import { Utilisateur } from '../classes/utilisateur';
import { FilterByAddressPipe } from '../pipes/filter-by-address.pipe';

@Component({
  selector: 'app-liste-techniciens',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, FilterByAddressPipe],
  templateUrl: './liste-techniciens.component.html',
  styleUrls: ['./liste-techniciens.component.css']
})
export class ListeTechniciensComponent implements OnInit {

  techniciens: Utilisateur[] = [];
  @Input() panneId!: number;
  searchAddress: string = '';

  private readonly technicienService = inject(TechnicienService);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.loadTechniciens();
  }

  loadTechniciens(): void {
    this.technicienService.getAllTechniciens().subscribe({
      next: (data: Utilisateur[]) => this.techniciens = data,
      error: (err) => console.error('Erreur chargement techniciens', err)
    });
  }

  prendreRendezVous(technicienId: number): void {
    if (!this.panneId) {
      alert('Erreur : ID panne manquant.');
      return;
    }
    this.userService.creerIntervention(this.panneId, technicienId).subscribe({
      next: () => alert('Intervention créée !'),
      error: (err) => alert('Erreur : ' + (err.error?.message || err.message))
    });
  }

  retour() {
    this.router.navigate(['/home']);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
