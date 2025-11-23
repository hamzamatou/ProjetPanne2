import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { InterventionJourComponent } from '../intervention-jour/intervention-jour.component';
import { InterventionAttenteComponent } from "../intervention-attente/intervention-attente.component";
import { InterventionEnCoursComponent } from "../intervention-en-cours/intervention-en-cours.component";
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [InterventionJourComponent, InterventionAttenteComponent, InterventionEnCoursComponent,NgIf]
})
export class DashboardComponent {

  technicienId: number = 5; 

  constructor(private router: Router) {}

  activeTab: string = 'jour'; 

goToInterventionsJour() {
  this.activeTab = 'jour';
}

goToInterventionsAttente() {
  this.activeTab = 'attente';
}

goToInterventionsEnCours() {
  this.activeTab = 'cours';
}
goBack() {
  window.history.back(); 
}
logout() {
  localStorage.removeItem('user');  
  this.router.navigate(['/login']); 
}

  
}
