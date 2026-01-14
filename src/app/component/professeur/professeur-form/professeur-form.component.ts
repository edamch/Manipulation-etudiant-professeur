import { Component, OnInit } from '@angular/core';
import { Professeur } from '../../../modele/professeur.modele';
import { ProfesseurService } from '../../../service/professeur.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {  MatCardModule } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-professeur-form',
  templateUrl: './professeur-form.component.html',
  standalone: true, 
  styleUrl:"./professeur-form.component.css",    
  imports: [FormsModule,CommonModule,MatCardModule,MatFormField,MatLabel,MatInputModule,MatButtonModule  ]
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

  isEditMode = false;
  professeurId?: number;

  constructor(
    private professeurService: ProfesseurService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
     this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.professeurId = +params['id'];
        this.loadEtudiant(this.professeurId);
      }
    });
  }
  loadEtudiant(id: number): void {
    this.professeurService.getProfesseurById(id).subscribe({
      next: (data) => { this.professeur = data; },
      error: () => { alert('Impossible de charger'); }
    });
  }

  onSubmit(): void {
    if (this.isEditMode && this.professeurId) {
      this.professeurService.updateProfesseur(this.professeurId, this.professeur)
        .subscribe(() => this.router.navigate(['/professeurs']));
    } else {
      this.professeurService.createProfesseur(this.professeur)
        .subscribe(() => this.router.navigate(['/professeurs']));
    }
  }
}
