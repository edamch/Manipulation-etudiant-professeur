import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class AuthService {
    private apiUrl='http://localhost:8082/api/auth';
    constructor(private httpClient: HttpClient) {
    }
    login(email: string, password: string)  {
        return this.httpClient.post<any>(`${this.apiUrl}/login`, { email, password });
    }
    getToken(): string | null {
        return localStorage.getItem('token');
    }
    logout() {
         console.log('LOGOUT CALLED');
        localStorage.clear();
    }
    isLoggedIn(): boolean {
        return this.getToken() !== null;
    }
    signup(data: any) {
        return this.httpClient.post<any>(`${this.apiUrl}/signup`, data);
    }
    getRole(): string | null {
        return localStorage.getItem('role');
    }
saveToken(token: string, role: string, personneId: number) {
  localStorage.setItem('token', token);
  localStorage.setItem('role', role.toUpperCase());
  if (personneId !== null && personneId !== undefined) {
    localStorage.setItem("personneId", String(personneId));
  } else {
    localStorage.removeItem("personneId");
  }
}
setPersonneId(id: number | undefined) {
  localStorage.setItem("personneId", String(id));
}
getPersonneId(): number | null {
  const id = localStorage.getItem('personneId');
  return id ? Number(id) : null;
}


}