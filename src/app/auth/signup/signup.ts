import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule, MatLabel, RouterModule,MatFormFieldModule,MatCardModule,MatIconModule,MatInputModule,MatSelectModule,MatButtonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
  standalone: true
})
export class SignupComponent {
  email = '';
  password = '';
  role: string | null = null;
  constructor(private authService: AuthService, private router: Router) {}
  onSignup() {
  this.authService.signup({
    email: this.email,
    password: this.password,
    role: this.role
  }).subscribe({
    next: (res) => {
      this.authService.saveToken(
        res.token,
        res.role,
        res.personneId
      );

      alert("Vous êtes inscrit");
      this.router.navigate(['/dashboard']);
    },
    error: () => {
      alert('Signup failed');
    }
  });
}
}