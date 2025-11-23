// print.service.ts
import { Injectable } from '@angular/core';
import { Intervention } from '../classes/intervention';

@Injectable({
  providedIn: 'root'
})
export class PrintService {

  constructor() {}

  printCloture(intervention: Intervention): void {
    const printFrame = document.createElement('iframe');
    printFrame.style.display = 'none';
    document.body.appendChild(printFrame);

    const frameDoc = printFrame.contentDocument || printFrame.contentWindow?.document;
    if (!frameDoc) return;

    const tech = intervention.technicien;
    const client = intervention.panne?.utilisateur;
    const panne = intervention.panne;

    // Paragraphe contractuel
    const contratPanne = panne
      ? `Le technicien ${tech.nom} ${tech.prenom} 
        est intervenu sur une panne signalée par ${client?.nom || 'Nom inconnu'} ${client?.prenom || ''}, 
        à l'adresse ${client?.adresse || 'non spécifiée'}. La panne consistait en : "${panne.description}". 
        L'intervention a été réalisée conformément aux normes professionnelles et le client reconnait avoir été informé des opérations effectuées.`
      : 'Aucune description de panne disponible pour cette intervention.';

    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Contrat de Clôture - PanTech</title>
          <style>
            body {
              font-family: 'Helvetica Neue', Arial, sans-serif;
              padding: 40px;
              color: #222;
              background-color: #fff;
              line-height: 1.6;
            }

            .header {
              text-align: center;
              margin-bottom: 50px;
            }
            .header h1 {
              color: #0a3d62;
              font-size: 28px;
              margin: 0;
              letter-spacing: 1px;
            }

            .contract {
              padding: 25px;
              border: 1px solid #ccc;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              background-color: #f9f9f9;
            }

            .contract p {
              text-align: justify;
              font-size: 16px;
              color: #333;
            }

            .signature {
              display: flex;
              justify-content: space-between;
              margin-top: 80px;
            }

            .signature div {
              width: 45%;
              text-align: center;
              border-top: 1px solid #000;
              padding-top: 10px;
              font-weight: bold;
            }

            @media print {
              body { margin: 0; padding: 40px; }
              @page { margin: 2cm; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>PanTech - Contrat de Clôture d’Intervention</h1>
          </div>

          <div class="contract">
            <p>${contratPanne}</p>
          </div>

          <div class="signature">
            <div>Signature Technicien</div>
            <div>Signature Client</div>
          </div>
        </body>
      </html>
    `;

    frameDoc.open();
    frameDoc.write(printContent);
    frameDoc.close();

    printFrame.onload = () => {
      printFrame.contentWindow?.print();
      setTimeout(() => document.body.removeChild(printFrame), 500);
    };
  }
}
