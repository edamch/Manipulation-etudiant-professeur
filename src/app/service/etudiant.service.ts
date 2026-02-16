import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { Etudiant } from "../modele/etudiant.modele";
@Injectable({
    providedIn: 'root'
})
export class EtudiantService {
    constructor(private http: HttpClient) {}
    private apiUrl ="http://localhost:8082/api/etudiants";
    getAllEtudiants():Observable<Etudiant[]> {
        return this.http.get<Etudiant[]>(this.apiUrl);
    }
    getEtudiantById(id:number):Observable<Etudiant> {
        return this.http.get<Etudiant>(`${this.apiUrl}/${id}`);
    }
    createEtudiant(etudiant: Etudiant, professeurId: number | undefined): Observable<Etudiant> {
    return this.http.post<Etudiant>(`${this.apiUrl}/createEtudiant?professeurId=${professeurId}`,{...etudiant, type: "etudiant"});
  }

    updateEtudiant(id:number, etudiant:Etudiant, professeurId: number):Observable<Etudiant> {
        return this.http.put<Etudiant>(`${this.apiUrl}/updateEtudiant/${id}?professeurId=${professeurId}`, etudiant);
    }
    deleteEtudiant(id:number):Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/deleteEtudiant/${id}`);
    }
    
}