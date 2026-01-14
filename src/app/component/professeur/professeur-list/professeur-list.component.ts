import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Professeur } from '../../../modele/professeur.modele';
import { Etudiant } from '../../../modele/etudiant.modele';
import { ProfesseurService } from '../../../service/professeur.service';
import { EtudiantService } from '../../../service/etudiant.service';
import { forkJoin } from 'rxjs';
import { EtudiantsProfDialog } from '../etudiant-detail.dialog';
@Component({
  selector: 'app-professeur-list',
  standalone: true,
  templateUrl: './professeur-list.component.html',
  styleUrls: ['./professeur-list.component.css'],
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
  ],
})
export class ProfesseurListComponent implements OnInit {
professeurs: (Professeur & { showEtudiants?: boolean })[] = [];
  etudiants: Etudiant[] = [];
  isLoading = true;
  constructor(
    private professeurService: ProfesseurService,
    private etudiantService: EtudiantService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    forkJoin({
      professeurs: this.professeurService.getAllProfesseurs(),
      etudiants: this.etudiantService.getAllEtudiants(),
    }).subscribe({
      next: ({ professeurs, etudiants }) => {
        this.professeurs = professeurs.map(p => ({
           ...p,
            showEtudiants: false }));
        this.etudiants = etudiants;
        this.assignEtudiantsToProfesseurs();
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: err => {
        console.error(err);
        this.isLoading = false;
      },
    });
  }

  assignEtudiantsToProfesseurs(): void {
    this.professeurs.forEach(prof => {
      prof.etudiants = this.etudiants.filter(e => e.professeur?.id === prof.id);
    });
  }
  showEtudiantDetails(prof: Professeur) {
  this.dialog.open(EtudiantsProfDialog, {
    width: '700px',
    data: prof,
  });
}

  deleteP(id: number | undefined): void {
    if (id != null) {
      this.professeurService.deleteProfesseur(id).subscribe({
        next: () => {
          this.professeurs = this.professeurs.filter(p => p.id != id);
          alert('Professeur supprimé');
          this.cdr.detectChanges();
        },
        error: () => alert('Erreur suppression'),
      });
    }
  }
}
