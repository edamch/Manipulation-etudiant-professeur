import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import { Etudiant } from '../../modele/etudiant.modele';
import { Professeur } from '../../modele/professeur.modele';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-etudiants-prof-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, RouterModule, MatIconModule],
  templateUrl: 'etudiant-detail.dialog.html',
  styles: [`
    h2 {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
    }
    th {
  background-color: #3b2cdf;; /* Bleu Material */
  color: #f0eeee;              /* Texte blanc */       /* Plus gras pour la lisibilité */
  font-weight: 300;          /* Plus gras pour la lisibilité */
  padding: 14px 12px;        /* Plus d'espace autour du texte */
  font-size: 15px;            /* Taille un peu plus grande */
  text-align: left;
  letter-spacing: 0.5px;   
  text-align: center;  /* Espacement entre les lettres */
}
    td {
  padding: 10px;
  border-bottom: 1px solid #978c8c;
  font-size: 14px;
  text-align: center;
  background-color: #f3efef;
  color: #625d5d;
}
    .no-student {
      padding: 10px;
      text-align: center;
      color: #555;
    }
  `]
})
export class EtudiantsProfDialog {
  constructor(
  @Inject(MAT_DIALOG_DATA) public data: Professeur & { etudiants?: Etudiant[] },
  private dialogRef: MatDialogRef<EtudiantsProfDialog>,
  private router: Router
) {}
  goToDetails(etudiantId: number | undefined){
    if (!etudiantId) return;
  this.dialogRef.close();
  this.router.navigate(['/etudiant/details', etudiantId]);
  }
}
