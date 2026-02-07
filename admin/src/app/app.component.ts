import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <div class="app-container" *ngIf="!isLoginPage">
      <app-sidebar></app-sidebar>
      <div class="main-content">
        <app-navbar></app-navbar>
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
    <router-outlet *ngIf="isLoginPage"></router-outlet>
  `,
  styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
      background: #f9fafb;
    }
    
    .main-content {
      flex: 1;
      margin-left: 260px;
      display: flex;
      flex-direction: column;
    }
    
    .content-area {
      margin-top: 70px;
      flex: 1;
      padding: 0;
    }
  `]
})
export class AppComponent {
  title = 'admin';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  get isLoginPage(): boolean {
    return this.router.url === '/login';
  }
}