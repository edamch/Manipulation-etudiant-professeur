import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Professeur } from "../modele/professeur.modele";
import { HttpClient } from "@angular/common/http";
@Injectable({
    providedIn: 'root'
})
export class ProfesseurService {
    constructor(private http: HttpClient) {}
    private apiUrl ="http://localhost:8082/api/professeurs";
    getAllProfesseurs():Observable<Professeur[]> {
        return this.http.get<Professeur[]>(this.apiUrl);
}
    getProfesseurById(id:number):Observable<Professeur> {
        return this.http.get<Professeur>(`${this.apiUrl}/${id}`);
    }
    createProfesseur(professeur:Professeur):Observable<Professeur> {
        return this.http.post<Professeur>(this.apiUrl+"/createProfesseur", {...professeur,type:"professeur"});
    }
    updateProfesseur(id:number, professeur:Professeur):Observable<Professeur> {
        return this.http.put<Professeur>(`${this.apiUrl}/updateProfesseur/${id}`, professeur);
    }
    deleteProfesseur(id:number):Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/deleteProfesseur/${id}`);
    }
    getEtudiantsByProfesseur(id:number):Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/${id}/etudiants`);
    }
}