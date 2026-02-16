import { Component } from "@angular/core";
import { AuthService } from "../auth.service";
import { Router, RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import {  MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  imports: [CommonModule, FormsModule, MatLabel, RouterModule,MatFormFieldModule,MatCardModule,MatInputModule,MatButtonModule,MatIconModule],
  standalone: true,
})
export class LoginComponent {
    email='';
    password='';
    constructor(private authService: AuthService,private router: Router) {}
    onLogin() {
        this.authService.login(this.email, this.password).subscribe({
            next: (response) => {
                console.log('LOGIN RESPONSE = ', response);
                this.authService.saveToken(response.token,response.role,response.personneId);
                this.router.navigate(['/dashboard']);

                
            },
            error: () => {
                alert('Login failed');
            }
        });
    }
}