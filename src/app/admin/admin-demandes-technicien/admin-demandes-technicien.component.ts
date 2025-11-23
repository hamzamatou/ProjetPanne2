import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { Utilisateur } from '../../classes/utilisateur';
import { SidebarComponent } from "../sidebar/sidebar.component";

@Component({
  selector: 'app-admin-demandes-technicien',
  standalone: true,
  imports: [NgFor, NgIf, SidebarComponent],
  templateUrl: './admin-demandes-technicien.component.html',
  styleUrls: ['./admin-demandes-technicien.component.css']
})
export class AdminDemandesTechnicienComponent implements OnInit {

  private readonly adminService: AdminService = inject(AdminService);
  private readonly router: Router = inject(Router);

  demandes: Utilisateur[] = [];
  message = '';

  ngOnInit(): void {
    this.loadDemandes();
  }

  loadDemandes() {
    this.adminService.getDemandesTechniciens().subscribe({
      next: data => this.demandes = data,
      error: () => this.message = 'Erreur lors du chargement des demandes'
    });
  }

  accepter(technicienId?: number) {
    if (!technicienId) return;

    this.adminService.getTechnicienById(technicienId).subscribe({
      next: technicien => {
  
        this.router.navigate(['/creer-technicien'], {
          state: { technicien }
        });
      },
      error: err => {
        console.error('Erreur récupération technicien:', err);
        this.message = 'Impossible de récupérer le technicien';
      }
    });
  }

  rejeter(technicienId?: number) {
    if (!technicienId) return;

    this.adminService.rejeterTechnicien(technicienId).subscribe({
      next: res => {
        this.message = res;
        this.loadDemandes();
      },
      error: () => this.message = 'Erreur lors du rejet'
    });
  }
}
