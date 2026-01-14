import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Etudiant } from '../../../modele/etudiant.modele';
import { EtudiantService } from '../../../service/etudiant.service';
import { ProfesseurService } from '../../../service/professeur.service';
import { Professeur } from '../../../modele/professeur.modele';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-etudiant-list',
  templateUrl: './etudiant-list.component.html',
  styleUrls: ['./etudiant-list.component.css'],
  standalone: true,     
  imports: [CommonModule, RouterModule, MatIconModule,
    MatButtonModule,
    MatDialogModule,]
})
export class EtudiantListComponent implements OnInit {
  etudiants: Etudiant[] = [];
  professeurs: Professeur[] = [];
  isLoading: boolean = true;
  constructor(
    private etudiantService: EtudiantService,
    private professeurService: ProfesseurService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
        forkJoin({
          professeurs: this.professeurService.getAllProfesseurs(),
          etudiants: this.etudiantService.getAllEtudiants()
        }).subscribe({
          next: ({ professeurs, etudiants }) => {
            this.professeurs = professeurs;
            this.etudiants = etudiants;    
            this.isLoading = false;
            this.cdr.detectChanges(); 
          },
          error:() => {
            this.isLoading = false;
            this.cdr.detectChanges();
          }
        });
  }
  getProfesseurName(etudiant: Etudiant): string {
    const prof = this.professeurs.find(p => p.id === etudiant.professeur?.id);
    return prof ? `${prof.nom} ${prof.prenom}` : '';
  }
  deleteEtudiant(id: number | undefined): void {
  if (id != null) {
    this.etudiantService.deleteEtudiant(id).subscribe({
      next: () => {
        this.etudiants = this.etudiants.filter(e => e.id != id);
        alert('Étudiant supprimé');
      },
      error: () => {
        alert('Erreur suppression');
      }
    });
  } 
}
}
