import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Professeur } from '../../../modele/professeur.modele';
import { ProfesseurService } from '../../../service/professeur.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {  MatCardModule } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../auth/auth.service';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-professeur-form',
  templateUrl: './professeur-form.component.html',
  standalone: true, 
  styleUrl:"./professeur-form.component.css",    
  imports: [FormsModule,CommonModule,MatCardModule,MatFormField,MatLabel,MatInputModule,MatButtonModule,MatDividerModule, MatIconModule  ]
})
export class ProfesseurFormComponent implements OnInit {
  professeur: Professeur = {
    nom: '',
    prenom: '',
    cid: 0,
    departement: '',
    specialite: '',
    nbHeureCours: 0
  };
  originalProfesseur!: Professeur;
  isEditMode = false;
  professeurId?: number;
  etudiants: any[] = [];
  constructor(
    private professeurService: ProfesseurService,
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
     this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = false;
        this.professeurId = +params['id'];
        this.loadEtudiant(this.professeurId);
        this.loadProfesseur(this.professeurId);
      }
    });
  }
  loadProfesseur(id: number): void {
    this.professeurService.getProfesseurById(id).subscribe(p => {
      this.originalProfesseur = JSON.parse(JSON.stringify(p)); 
      this.professeur = { ...p };
      
      setTimeout(() => {
        this.changeDetectorRef.detectChanges();
      });
    });
  }
  loadEtudiant(id: number): void {
    this.professeurService.getEtudiantsByProfesseur(id).subscribe({
      next: (etudiants) => { this.etudiants = etudiants; },
      error: () => { alert('Impossible de charger'); }
    });
  }
    resetForm() {
    this.professeur = { ...this.originalProfesseur };
  
  }
  enableEdit() {
  this.isEditMode = true;
  this.professeur = {...this.professeur};
}
  onSubmit(): void {
    if (this.isEditMode && this.professeurId) {
      this.professeurService.updateProfesseur(this.professeurId, this.professeur)
        .subscribe(() => this.router.navigate(['/professeurs']));
    } else {
      this.professeurService.createProfesseur(this.professeur).subscribe(res => {
   this.auth.setPersonneId(res.id);
   this.router.navigate(['/professeur/modifier', res.id]);
});

    }
  }
}
