import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { Utilisateur } from '../../classes/utilisateur';
import { inject } from '@angular/core';
import { SidebarComponent } from "../sidebar/sidebar.component";
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-all-techniciens',
  templateUrl: './all-techniciens.component.html',
  styleUrls: ['./all-techniciens.component.css'],
  imports: [SidebarComponent,NgIf,NgFor]
})
export class AllTechniciensComponent implements OnInit {

  techniciens: Utilisateur[] = [];
  message: string = '';

  // Injection via inject() au lieu du constructeur
  private adminService: AdminService = inject(AdminService);

  ngOnInit(): void {
    this.loadTechniciens();
  }

  loadTechniciens(): void {
    this.adminService.getAllTechniciens().subscribe({
      next: (data) => this.techniciens = data,
      error: (err) => this.message = 'Erreur lors du chargement des techniciens.'
    });
  }
}
