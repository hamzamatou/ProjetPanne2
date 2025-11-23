import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TechnicienService } from '../services/technicien.service';
import { Intervention } from '../classes/intervention';
import { NgIf, NgFor, DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-intervention-jour',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe, NgClass],
  templateUrl: './intervention-jour.component.html',
  styleUrls: ['./intervention-jour.component.css']
})
export class InterventionJourComponent implements OnInit {
  technicienId!: number;
  interventions: Intervention[] = [];
  loading = false;
  errorMessage = '';

  // Notification toast
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' | 'warning' = 'info';

  selectedDate: Date = new Date();  // date sélectionnée (par défaut aujourd'hui)
  selectedDateString: string = '';  // format yyyy-MM-dd pour l'input

  constructor(
    private technicienService: TechnicienService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.technicienId = Number(this.route.snapshot.paramMap.get('technicienId'));
    this.selectedDateString = this.formatDateForInput(this.selectedDate);
    if (this.technicienId) {
      this.loadInterventionsParDate(this.selectedDate);
    }
  }

  // Fonction pour formater la date pour l'input
  formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  // Gestion du changement de date
  onDateChange(event: any) {
    this.selectedDateString = event.target.value;
    this.selectedDate = new Date(this.selectedDateString);
    this.loadInterventionsParDate(this.selectedDate);
  }

  // Charger les interventions selon la date
  loadInterventionsParDate(date: Date): void {
    this.loading = true;
    this.technicienService.getInterventionsParDate(this.technicienId, date)
      .subscribe({

        next: (data) => {
          this.interventions = data;
          this.loading = false;
        },
        error: (err) => {
          this.showToast('Erreur lors du chargement du planning.', 'error');
          console.error(err);
          this.loading = false;
        }
      });
  }

  clientPresent(intervention: Intervention): void {
    this.technicienService.demarrerIntervention(intervention.id!).subscribe({
      next: () => {
        this.showToast('Intervention démarrée avec succès.', 'success');
        this.loadInterventionsParDate(this.selectedDate);
      },
      error: () => this.showToast('Erreur : impossible de démarrer cette intervention.', 'error')
    });
  }

  clientAbsent(intervention: Intervention): void {
    this.technicienService.marquerClientAbsent(intervention.id!).subscribe({
      next: () => {
        this.showToast('Client marqué comme absent.', 'success');
        this.loadInterventionsParDate(this.selectedDate);
      },
      error: () => this.showToast('Erreur : impossible de marquer le client absent.', 'error')
    });
  }

  getBadgeClass(statut: string): string {
    switch (statut) {
      case 'PLANIFIEE': return 'bg-info';
      case 'EN_COURS': return 'bg-warning';
      case 'CLOTUREE': return 'bg-success';
      case 'ANNULEE': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  // Affichage des toasts
  showToast(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', duration = 3000) {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => this.toastMessage = '', duration);
  }
}
