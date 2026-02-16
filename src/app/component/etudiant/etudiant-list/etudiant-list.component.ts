import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Etudiant } from '../../../modele/etudiant.modele';
import { EtudiantService } from '../../../service/etudiant.service';
import { ProfesseurService } from '../../../service/professeur.service';
import { Professeur } from '../../../modele/professeur.modele';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../auth/auth.service';
import { MatTableModule } from '@angular/material/table';
@Component({
  selector: 'app-etudiant-list',
  templateUrl: './etudiant-list.component.html',
  styleUrls: ['./etudiant-list.component.css'],
  standalone: true,     
  imports: [CommonModule, RouterModule, MatIconModule,
    MatButtonModule,
    MatDialogModule,MatTableModule]
})
export class EtudiantListComponent implements OnInit {
  etudiants: Etudiant[] = [];
  professeurs: Professeur[] = [];
  isLoading: boolean = true;
  isReadOnly = true;
  displayedColumns: string[] = [
  'nom',
  'prenom',
  'cid',
  'filiere',
  'niveau',
  'matricule',
  'prof',

];

  constructor(
    private etudiantService: EtudiantService,
    private professeurService: ProfesseurService,
    private cdr: ChangeDetectorRef,
    private auth: AuthService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
     const role = this.auth.getRole();
  this.isReadOnly = role !== 'ADMIN';

  this.displayedColumns = [
    'nom',
    'prenom',
    'cid',
    'filiere',
    'niveau',
    'matricule'
  ];

  if (role === 'ADMIN') {
    this.displayedColumns.push('prof');
    this.displayedColumns.push('actions');
  }
  if (role === 'ETUDIANT') {
    this.displayedColumns.push('prof');

  }

  if (role === 'ADMIN' || role === 'ETUDIANT') {
    this.professeurService.getAllProfesseurs().subscribe(profs => {
      this.professeurs = profs;
    });
  }


  this.professeurService.getAllProfesseurs().subscribe(profs => {
    this.professeurs = profs;
  });

  this.route.queryParams.subscribe(params => {
    const mine = params['mine'] === 'true';
    const role = this.auth.getRole();
    const id = this.auth.getPersonneId();

    if (role === 'PROFESSEUR' && mine && id) {
      this.professeurService.getEtudiantsByProfesseur(id).subscribe(data => {
        this.etudiants = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      });
    } else {
      this.etudiantService.getAllEtudiants().subscribe(data => {
        this.etudiants = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      });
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
