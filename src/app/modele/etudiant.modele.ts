import { Professeur } from "./professeur.modele"

export interface Etudiant {
    id?:number;
    nom:string;
    prenom:string;
    cid:number;
    matricule:string;
    niveau:string;
    filiere:string;
    professeur?:Professeur;
}