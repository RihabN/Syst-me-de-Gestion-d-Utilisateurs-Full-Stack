import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <div class="dashboard-container">
      <mat-card>
        <h1>Welcome to Dashboard</h1>
        <p *ngIf="currentUser">Hello, {{currentUser.firstName}} {{currentUser.lastName}}!</p>
        <p>Email: {{currentUser?.email}}</p>
        <button mat-raised-button color="warn" (click)="logout()">Logout</button>
      </mat-card>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 40px;
    }
    mat-card {
      max-width: 600px;
      margin: 0 auto;
      padding: 32px;
      text-align: center;
    }
    h1 {
      margin-bottom: 24px;
    }
    p {
      margin: 16px 0;
      font-size: 18px;
    }
    button {
      margin-top: 24px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: AuthResponse | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
