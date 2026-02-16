import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtudiantListComponent } from './component/etudiant/etudiant-list/etudiant-list.component';
import { EtudiantFormComponent } from './component/etudiant/etudiant-form/etudiant-form.component';
import { ProfesseurListComponent } from './component/professeur/professeur-list/professeur-list.component';
import { ProfesseurFormComponent } from './component/professeur/professeur-form/professeur-form.component';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup';
import { AuthGuard } from './auth/auth.guard';
import { DashboardComponent } from './dashboard/dashboard';


export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  { path: 'professeurs', component: ProfesseurListComponent, canActivate: [AuthGuard] },
  { path: 'professeur/ajouter', component: ProfesseurFormComponent, canActivate: [AuthGuard] },
  { path: 'professeur/modifier/:id', component: ProfesseurFormComponent, canActivate: [AuthGuard] },

  { path: 'etudiants', component: EtudiantListComponent, canActivate: [AuthGuard] },
  { path: 'etudiant/ajouter', component: EtudiantFormComponent, canActivate: [AuthGuard] },
  { path: 'etudiant/modifier/:id', component: EtudiantFormComponent, canActivate: [AuthGuard] },

  { path: '**', redirectTo: 'login' }
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }