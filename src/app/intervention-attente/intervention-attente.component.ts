import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TechnicienService } from '../services/technicien.service';
import { DatePipe, NgClass, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Intervention } from '../classes/intervention';

@Component({
  selector: 'app-intervention-attente',
  imports: [NgIf, NgFor, FormsModule, DatePipe,NgClass],
  templateUrl: './intervention-attente.component.html',
  styleUrls: ['./intervention-attente.component.css']
})
export class InterventionAttenteComponent implements OnInit {
  technicienId!: number;
  interventions: Intervention[] = [];
  loading = false;
  errorMessage = '';
  popupInterventionId: number | null = null;
  confirmDateMap: { [key: number]: string } = {}; // stocke la date sélectionnée
  minDate: string = new Date().toISOString().slice(0,16); // date minimale pour l'input

  // Notifications
  notification = { message: '', type: 'info' };

  constructor(
    private technicienService: TechnicienService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.technicienId = Number(this.route.snapshot.paramMap.get('technicienId'));
    if (this.technicienId) {
      this.loadInterventions();
    }
  }

  loadInterventions(): void {
    this.loading = true;
    this.technicienService.getInterventionsEnAttente(this.technicienId)
      .subscribe({
        next: (data) => {
          this.interventions = data;
          this.loading = false;
        },
        error: (err) => {
          this.showNotification('Erreur lors du chargement des interventions', 'error');
          console.error(err);
          this.loading = false;
        }
      });
  }

  openPopup(interventionId: number): void {
    this.popupInterventionId = interventionId;
    this.confirmDateMap[interventionId] = new Date().toISOString().slice(0,16); 
    this.minDate = new Date().toISOString().slice(0,16);
  }

  closePopup(): void {
    this.popupInterventionId = null;
  }

  confirmerInterventionPopup(): void {
    if (!this.popupInterventionId) return;

    const intervention = this.interventions.find(i => i.id === this.popupInterventionId);
    const selectedDateStr = this.confirmDateMap[this.popupInterventionId];

    if (!selectedDateStr) {
      this.showNotification('Veuillez sélectionner une date.', 'warning');
      return;
    }

    const selectedDate = new Date(selectedDateStr);
    const now = new Date();

    if (selectedDate <= now) {
      this.showNotification('La date de planification doit être supérieure à la date actuelle.', 'warning');
      return;
    }

    this.technicienService.confirmerIntervention(intervention!.id!, selectedDateStr)
      .subscribe({
        next: (res) => {
          intervention!.statut = res.statut;
          intervention!.datePlanifiee = res.datePlanifiee;
          this.closePopup();
          this.showNotification('Intervention confirmée et planifiée !', 'success');
        },
        error: (err) => {
          console.error(err);
          this.showNotification('Erreur lors de la confirmation de l’intervention.', 'error');
        }
      });
  }

  annuler(intervention: Intervention): void {
    if (!confirm('Voulez-vous vraiment annuler cette intervention ?')) return;

    this.technicienService.annulerIntervention(intervention.id!)
      .subscribe({
        next: (res) => {
          intervention.statut = res.statut;
          this.showNotification('Intervention annulée.', 'success');
        },
        error: (err) => {
          console.error(err);
          this.showNotification('Erreur lors de l’annulation.', 'error');
        }
      });
  }

  getStatutClass(statut: string): string {
    return statut.toLowerCase();
  }

  // Méthode pour afficher les notifications
  showNotification(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info', duration = 3000) {
    this.notification.message = message;
    this.notification.type = type;

    setTimeout(() => {
      this.notification.message = '';
    }, duration);
  }
}
