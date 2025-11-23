import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { Utilisateur } from '../../classes/utilisateur';
import { SidebarComponent } from "../sidebar/sidebar.component";

import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  imports: [SidebarComponent]
})
export class AdminDashboardComponent implements OnInit, AfterViewInit {

  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('pieCanvas') pieCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('lineCanvas') lineCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('map') mapContainer!: ElementRef<HTMLDivElement>;

  private ctxBar!: CanvasRenderingContext2D | null;
  private ctxPie!: CanvasRenderingContext2D | null;
  private ctxLine!: CanvasRenderingContext2D | null;

  demandesCount: number = 0;
  techniciensCount: number = 0;

  interventionsByMonth: any[] = [];
  interventionsByStatus: any = {};

  barChart: any;
  pieChart: any;
  lineChart: any;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadInterventionStats();
  }

  ngAfterViewInit(): void {
    this.ctxBar = this.barCanvas.nativeElement.getContext('2d');
    this.ctxPie = this.pieCanvas.nativeElement.getContext('2d');
    this.ctxLine = this.lineCanvas.nativeElement.getContext('2d');
  }

  // ------------------ BAR CHART ------------------
  loadStats(): void {
    this.adminService.getDemandesTechniciens().subscribe((demandes: Utilisateur[]) => {
      console.log('Demandes techniciens:', demandes); // 🔹 debug
      this.demandesCount = demandes.length;
      this.drawBarChart();
    });

    this.adminService.getAllTechniciens().subscribe((techniciens: Utilisateur[]) => {
      console.log('Tous les techniciens:', techniciens); // 🔹 debug
      this.techniciensCount = techniciens.length;
      this.drawBarChart();
    });
  }

  drawBarChart() {
    if (!this.ctxBar) return;
    if (this.barChart) this.barChart.destroy();

    this.barChart = new Chart(this.ctxBar, {
      type: 'bar',
      data: {
        labels: ['Demandes', 'Techniciens'],
        datasets: [{
          label: 'Statistiques',
          data: [this.demandesCount, this.techniciensCount],
          backgroundColor: ['#42A5F5', '#66BB6A']
        }]
      },
      options: { responsive: true }
    });
  }

  // ------------------ PIE & LINE CHART ------------------
  loadInterventionStats(): void {
    this.adminService.getInterventionsPerMonth().subscribe(data => {
      console.log('Interventions par mois:', data); // 🔹 debug
      this.interventionsByMonth = data;
      this.drawLineChart();
    });

    this.adminService.getInterventionsByStatus().subscribe(data => {
      console.log('Interventions par statut:', data); // 🔹 debug
      this.interventionsByStatus = data;
      this.drawPieChart();
    });
  }

  drawPieChart() {
    if (!this.ctxPie) return;
    if (this.pieChart) this.pieChart.destroy();

    console.log('Création Pie Chart avec:', this.interventionsByStatus); // 🔹 debug

    this.pieChart = new Chart(this.ctxPie, {
      type: 'pie',
      data: {
        labels: Object.keys(this.interventionsByStatus),
        datasets: [{
          data: Object.values(this.interventionsByStatus),
          backgroundColor: ['#FFA726', '#29B6F6', '#66BB6A', '#EF5350']
        }]
      }
    });
  }

  drawLineChart() {
    if (!this.ctxLine) return;
    if (this.lineChart) this.lineChart.destroy();

    console.log('Création Line Chart avec:', this.interventionsByMonth); // 🔹 debug

    this.lineChart = new Chart(this.ctxLine, {
      type: 'line',
      data: {
        labels: this.interventionsByMonth.map(m => m.month),
        datasets: [{
          label: 'Nombre d’interventions',
          data: this.interventionsByMonth.map(m => m.count),
          borderColor: '#42A5F5',
          fill: false,
          tension: 0.3
        }]
      }
    });
  }
}
