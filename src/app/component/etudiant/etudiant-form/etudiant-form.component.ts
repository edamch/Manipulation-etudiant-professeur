import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Etudiant } from '../../../modele/etudiant.modele';
import { Professeur } from '../../../modele/professeur.modele';
import { Router, ActivatedRoute } from '@angular/router';
import { EtudiantService } from '../../../service/etudiant.service';
import { ProfesseurService } from '../../../service/professeur.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../auth/auth.service';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
@Component({
  selector: 'app-etudiant-form',
  templateUrl: './etudiant-form.component.html',
  styleUrls: ['./etudiant-form.component.css'],
  standalone: true,      
  imports: [FormsModule,CommonModule,MatCardModule,MatFormFieldModule,MatInputModule,MatButtonModule,MatSelectModule,MatIconModule,MatDividerModule  ]
})
export class EtudiantFormComponent implements OnInit {
  etudiant: Etudiant = {
      nom: '',
      prenom: '',
      cid: 0,
      matricule: '',
      niveau: '',
      filiere: ''
  };

  originalEtudiant!: Etudiant;
  professeurs: Professeur[] = [];
  selectedProfesseurId?: number ; 
  isEditMode = false;
  isDetailsMode=false;
  etudiantId?: number;

  constructor(
    private etudiantService: EtudiantService,
    private professeurService: ProfesseurService,
    public router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.professeurService.getAllProfesseurs().subscribe(p => this.professeurs = p);
    this.etudiantId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.etudiantId) {
      this.isEditMode = false;
      this.isDetailsMode=true
      this.etudiantService.getEtudiantById(this.etudiantId)
        .subscribe(e => {
          this.originalEtudiant = JSON.parse(JSON.stringify(e)); 
        this.etudiant = { ...e };     
          this.selectedProfesseurId = e.professeur?.id;
          setTimeout(() => {
    this.changeDetectorRef.detectChanges();
  });
        });
    }
  }
  enableEdit() {
  this.isEditMode = true;
  this.isDetailsMode = false;
  this.etudiant = { ...this.originalEtudiant };
  this.selectedProfesseurId = this.originalEtudiant.professeur?.id;
}
  resetForm() {
    this.etudiant = { ...this.originalEtudiant };
    this.selectedProfesseurId = this.originalEtudiant.professeur?.id;
  }

  onSubmit(): void {
    if (this.isEditMode && !this.isDetailsMode && this.etudiantId) {
      this.etudiantService.updateEtudiant(this.etudiantId, this.etudiant,this.selectedProfesseurId!)
        .subscribe(() => this.router.navigate(['/etudiants']));
    } else {
      this.etudiantService.createEtudiant(this.etudiant,this.selectedProfesseurId).subscribe(res => {
   this.auth.setPersonneId(res.id);
   this.router.navigate(['/etudiant/modifier', res.id]);
});
      }
    }
  }

