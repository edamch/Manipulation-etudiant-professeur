import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import { Etudiant } from '../../modele/etudiant.modele';
import { Professeur } from '../../modele/professeur.modele';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../auth/auth.service';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-etudiants-prof-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, RouterModule, MatIconModule,MatTableModule],
  templateUrl: 'etudiant-detail.dialog.html',
  styles: [`
   .dialog-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.custom-table {
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
}

.mat-mdc-header-row {
  background: #3c5fa0;
}

.mat-mdc-header-cell {
text-align: center;
  color: white;
  font-weight: 600;
}

.mat-mdc-row:nth-child(even) {
  background: #f8fafc;
}

.mat-mdc-cell {
text-align: center;
  padding: 12px;
}

.empty {
  text-align: center;
  padding: 20px;
  color: #64748b;
}

  `]
})
export class EtudiantsProfDialog {
   isAdmin = false;
  constructor(
  @Inject(MAT_DIALOG_DATA) public data: Professeur & { etudiants?: Etudiant[] },
  private dialogRef: MatDialogRef<EtudiantsProfDialog>,
  private router: Router,
  private auth: AuthService
) {
  if(this.auth.getRole()==='ADMIN'){
    this.isAdmin=true;
  }
}

  goToDetails(etudiantId: number | undefined){
    if (!etudiantId) return;
  this.dialogRef.close();
  this.router.navigate(['/etudiant/details', etudiantId]);
  }
}
