import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtudiantListComponent } from './component/etudiant/etudiant-list/etudiant-list.component';
import { EtudiantFormComponent } from './component/etudiant/etudiant-form/etudiant-form.component';
import { ProfesseurListComponent } from './component/professeur/professeur-list/professeur-list.component';
import { ProfesseurFormComponent } from './component/professeur/professeur-form/professeur-form.component';


export const routes: Routes = [
  { path: '', redirectTo: '/etudiants', pathMatch: 'full' },
  { path: 'etudiants', component: EtudiantListComponent },
  { path: 'etudiant/ajouter', component: EtudiantFormComponent },
  { path: 'etudiant/modifier/:id', component: EtudiantFormComponent },
  { path: 'professeurs', component: ProfesseurListComponent },
  { path: 'professeur/ajouter', component: ProfesseurFormComponent },
  { path: 'professeur/modifier/:id', component: ProfesseurFormComponent },
  {path: 'etudiant/details/:id', component: EtudiantFormComponent},
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }