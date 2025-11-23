import { Pipe, PipeTransform } from '@angular/core';
import { Utilisateur } from '../classes/utilisateur'; // adapte le chemin si nécessaire

@Pipe({
  name: 'filterByAddress',
  standalone: true // permet de l’utiliser directement dans un composant standalone
})
export class FilterByAddressPipe implements PipeTransform {

  transform(techniciens: Utilisateur[], searchText: string): Utilisateur[] {
    if (!techniciens) return [];
    if (!searchText) return techniciens;

    searchText = searchText.toLowerCase();

    return techniciens.filter(t => 
      t.adresse.toLowerCase().includes(searchText)
    );
  }

}
