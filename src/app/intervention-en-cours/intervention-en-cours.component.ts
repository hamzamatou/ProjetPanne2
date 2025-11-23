import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf, NgFor, DatePipe, NgClass } from '@angular/common';
import { TechnicienService } from '../services/technicien.service';
import { Intervention } from '../classes/intervention';
import { PrintService } from '../services/print.service';

@Component({
  selector: 'app-intervention-en-cours',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe,NgClass],
  templateUrl: './intervention-en-cours.component.html',
  styleUrls: ['./intervention-en-cours.component.css']
})
export class InterventionEnCoursComponent implements OnInit {
  technicienId!: number;
  interventions: Intervention[] = [];
  loading = false;
  errorMessage = '';
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' | 'warning' = 'info';

  constructor(
    private technicienService: TechnicienService,
    private route: ActivatedRoute,
    private printService: PrintService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('technicienId');
    if (!idParam || isNaN(+idParam)) {
      this.showToast('Technicien non spécifié ou ID invalide.', 'error');
      return;
    }
    this.technicienId = +idParam;
    this.loadInterventionsEnCours();
  }

  loadInterventionsEnCours(): void {
    this.loading = true;
    this.errorMessage = '';

    this.technicienService.getInterventionsEnCoursByTechnicien(this.technicienId)
      .subscribe({
        next: (data) => {
          this.interventions = data;
          if (this.interventions.length === 0) {
            this.showToast('Aucune intervention en cours.', 'info');
          }
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.showToast('Erreur lors du chargement des interventions en cours.', 'error');
          this.loading = false;
        }
      });
  }

  cloturer(intervention: Intervention): void {
    this.technicienService.cloturerIntervention(intervention.id!).subscribe({
      next: () => {
        this.showToast('Intervention clôturée avec succès.', 'success');
        this.loadInterventionsEnCours();
      },
      error: () => this.showToast('Erreur lors de la clôture de l’intervention.', 'error')
    });
    this.printService.printCloture(intervention);

  }

  annuler(intervention: Intervention): void {
    this.technicienService.annulerIntervention(intervention.id!).subscribe({
      next: () => {
        this.showToast('Intervention annulée.', 'warning');
        this.loadInterventionsEnCours();
      },
      error: () => this.showToast('Erreur lors de l’annulation de l’intervention.', 'error')
    });
  }

  showToast(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', duration = 3000) {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => this.toastMessage = '', duration);
  }
}
