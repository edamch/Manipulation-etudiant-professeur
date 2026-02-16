import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from './auth/auth.service';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import {MatMenuModule} from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    RouterLink,
    MatToolbar,
    MatIconModule,
    MatButtonModule,
    CommonModule,
    MatSidenavModule,MatMenuModule,MatDividerModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],


})
export class AppComponent {
  constructor(private auth: AuthService, private router: Router) {}
  get isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  get role(): string | null {
    return (this.auth.getRole() ?? '').toString().toUpperCase() || null;
  }

  get personneId(): number | null {
    const id = localStorage.getItem('personneId');
    return id ? Number(id) : null;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}