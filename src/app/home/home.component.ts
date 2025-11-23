import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PanneService } from '../services/panne.service';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { ListeTechniciensComponent } from '../liste-techniciens/liste-techniciens.component';
import { Router, RouterLink } from '@angular/router';

interface Message {
  role: 'user' | 'ai' | 'error';
  content: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, NgFor, NgClass, NgIf, ListeTechniciensComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  description: string = '';
  messages: Message[] = [];
  showListeTech = false;
  idPanneCreee: number | null = null;

  isAuthenticated = false;
  userName: string = '';

  constructor(private panneService: PanneService, private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('user');
    if (user) {
      const parsedUser = JSON.parse(user);
      this.isAuthenticated = true;
      this.userName = parsedUser.nom || parsedUser.name || 'Utilisateur';
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isAuthenticated = false;
    this.userName = '';
    this.router.navigate(['/login']);
  }

  analyser() {
    const desc = this.description.trim();
    if (!desc) {
      this.messages.push({ role: 'error', content: 'Veuillez décrire le problème de votre PC' });
      return;
    }

    this.messages.push({ role: 'user', content: desc });
    this.description = '';

    this.panneService.creerPanne(desc).subscribe({
      next: (panne) => {
        this.idPanneCreee = (panne as any).id ?? null;

        if (panne.naturePanne === 'matérielle') {
          this.messages.push({ role: 'ai', content: 'Panne matérielle. Consultez un technicien.' });
        } else if (panne.diagIa?.resultat) {
          this.messages.push({ role: 'ai', content: panne.diagIa.resultat });
        } else {
          this.messages.push({ role: 'error', content: 'Le diagnostic n\'est pas disponible.' });
        }
      },
      error: () => {
        this.messages.push({ role: 'error', content: "Erreur lors de la création de la panne" });
      }
    });
  }

  consulterTechnicien() {
    if (!this.idPanneCreee) {
      alert('Veuillez d’abord signaler une panne.');
      return;
    }

    if (!this.isAuthenticated) {
      this.router.navigate(['/login']);
      return;
    }

    this.showListeTech = true;
  }
}
