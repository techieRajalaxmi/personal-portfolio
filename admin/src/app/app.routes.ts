import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: '', 
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { 
        path: 'projects', 
        loadComponent: () => import('./pages/projects/projects.component').then(m => m.ProjectsComponent)
      },
      { 
        path: 'skills', 
        loadComponent: () => import('./pages/skills/skills.component').then(m => m.SkillsComponent)
      },
      { 
        path: 'clients', 
        loadComponent: () => import('./pages/clients/clients.component').then(m => m.ClientsComponent)
      },
      { 
        path: 'employment', 
        loadComponent: () => import('./pages/employment/employment.component').then(m => m.EmploymentComponent)
      },
      { 
        path: 'certifications', 
        loadComponent: () => import('./pages/certifications/certifications.component').then(m => m.CertificationsComponent)
      },
      { 
        path: 'activity-logs', 
        loadComponent: () => import('./pages/activity-logs/activity-logs.component').then(m => m.ActivityLogsComponent)
      },
      { 
        path: 'permissions', 
        loadComponent: () => import('./pages/permissions/permissions.component').then(m => m.PermissionsComponent)
      },
      { 
        path: 'payments', 
        loadComponent: () => import('./pages/payments/payments.component').then(m => m.PaymentsComponent)
      },
      { 
        path: 'ui-settings', 
        loadComponent: () => import('./pages/ui-settings/ui-settings.component').then(m => m.UiSettingsComponent)
      }
    ]
  },
  { path: '**', redirectTo: '/dashboard' }
];