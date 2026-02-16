import { Etudiant } from "./etudiant.modele"

export interface Professeur {

    id?:number;
    nom:string;
    prenom:string;
    cid:number;
    departement:string;
    nbHeureCours:number;
    specialite:string;
    etudiants?:Etudiant[];
}