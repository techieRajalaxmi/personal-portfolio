# Angular Admin Panel Setup Guide

## Overview
This document provides step-by-step instructions for setting up the Angular admin panel for the portfolio platform. The admin panel will be located at `/app/admin` and will run on port 4200.

---

## Prerequisites
- Node.js 18+ and npm/yarn installed
- Angular CLI installed globally: `npm install -g @angular/cli`
- Backend API running on port 8080 (Java Spring Boot)
- MySQL database configured

---

## 1. PROJECT SETUP

### Initialize Angular Project
```bash
cd /app
ng new admin --routing --style=css --skip-git
cd admin
```

### Install Dependencies
```bash
# UI Components
npm install @angular/material @angular/cdk --save
npm install bootstrap --save
npm install chart.js ng2-charts --save
npm install lucide-angular --save

# Authentication & HTTP
npm install @auth0/angular-jwt --save

# Forms & Validation
npm install @angular/forms --save

# Date handling
npm install date-fns --save
```

---

## 2. PROJECT STRUCTURE

```
/app/admin/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── api.service.ts
│   │   │   │   ├── projects.service.ts
│   │   │   │   ├── skills.service.ts
│   │   │   │   ├── employment.service.ts
│   │   │   │   ├── clients.service.ts
│   │   │   │   ├── analytics.service.ts
│   │   │   │   └── ui-settings.service.ts
│   │   │   └── models/
│   │   │       ├── user.model.ts
│   │   │       ├── project.model.ts
│   │   │       ├── skill.model.ts
│   │   │       └── ...
│   │   ├── pages/
│   │   │   ├── login/
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── login.component.html
│   │   │   │   └── login.component.css
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.css
│   │   │   ├── skills/
│   │   │   ├── employment/
│   │   │   ├── projects/
│   │   │   ├── clients/
│   │   │   ├── ui-settings/
│   │   │   ├── activity-logs/
│   │   │   └── system-health/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── sidebar/
│   │   │   │   ├── navbar/
│   │   │   │   ├── footer/
│   │   │   │   └── ...
│   │   │   └── pipes/
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── assets/
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 3. ROUTING CONFIGURATION

### app-routing.module.ts
```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SkillsComponent } from './pages/skills/skills.component';
import { EmploymentComponent } from './pages/employment/employment.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ClientsComponent } from './pages/clients/clients.component';
import { UiSettingsComponent } from './pages/ui-settings/ui-settings.component';
import { ActivityLogsComponent } from './pages/activity-logs/activity-logs.component';
import { SystemHealthComponent } from './pages/system-health/system-health.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: '', 
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'skills', component: SkillsComponent },
      { path: 'employment', component: EmploymentComponent },
      { path: 'projects', component: ProjectsComponent },
      { path: 'clients', component: ClientsComponent },
      { path: 'ui-settings', component: UiSettingsComponent },
      { path: 'activity-logs', component: ActivityLogsComponent },
      { path: 'system-health', component: SystemHealthComponent }
    ]
  },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

---

## 4. CORE SERVICES

### auth.service.ts
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

interface AuthResponse {
  token: string;
  user: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<AuthResponse>(\`\${this.apiUrl}/auth/login\`, { email, password })
      .pipe(
        tap(response => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        })
      );
  }

  loginWithGoogle(): void {
    window.location.href = \`\${this.apiUrl}/auth/oauth/google\`;
  }

  loginWithGitHub(): void {
    window.location.href = \`\${this.apiUrl}/auth/oauth/github\`;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
```

### api.service.ts
```typescript
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  get<T>(endpoint: string, params?: any): Observable<T> {
    return this.http.get<T>(\`\${this.apiUrl}\${endpoint}\`, { params });
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(\`\${this.apiUrl}\${endpoint}\`, data);
  }

  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(\`\${this.apiUrl}\${endpoint}\`, data);
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(\`\${this.apiUrl}\${endpoint}\`);
  }
}
```

---

## 5. AUTH GUARD & INTERCEPTOR

### auth.guard.ts
```typescript
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.authService.isAuthenticated()) {
      return true;
    }

    this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }
}
```

### auth.interceptor.ts
```typescript
import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();
    
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: \`Bearer \${token}\`
        }
      });
    }

    return next.handle(request);
  }
}
```

---

## 6. ENVIRONMENT CONFIGURATION

### environment.ts
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### environment.prod.ts
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-domain.com/api'
};
```

---

## 7. APP MODULE CONFIGURATION

### app.module.ts
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';

// Components
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SkillsComponent } from './pages/skills/skills.component';
import { EmploymentComponent } from './pages/employment/employment.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ClientsComponent } from './pages/clients/clients.component';
import { UiSettingsComponent } from './pages/ui-settings/ui-settings.component';
import { ActivityLogsComponent } from './pages/activity-logs/activity-logs.component';
import { SystemHealthComponent } from './pages/system-health/system-health.component';

// Shared Components
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

// Interceptors
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    SkillsComponent,
    EmploymentComponent,
    ProjectsComponent,
    ClientsComponent,
    UiSettingsComponent,
    ActivityLogsComponent,
    SystemHealthComponent,
    SidebarComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatSnackBarModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSlideToggleModule,
    MatChipsModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

---

## 8. ADMIN PAGE EXAMPLES

### Login Component (login.component.ts)
```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  submitted = false;
  error = '';
  returnUrl: string;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  get f() { return this.loginForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.authService.login(this.f.email.value, this.f.password.value)
      .subscribe(
        () => {
          this.router.navigate([this.returnUrl]);
        },
        error => {
          this.error = error.error?.message || 'Login failed';
          this.loading = false;
        }
      );
  }

  loginWithGoogle(): void {
    this.authService.loginWithGoogle();
  }

  loginWithGitHub(): void {
    this.authService.loginWithGitHub();
  }
}
```

### Dashboard Component (dashboard.component.ts)
```typescript
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats = {
    totalProjects: 0,
    totalSkills: 0,
    totalClients: 0,
    totalEmployment: 0
  };
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Load dashboard statistics
    this.apiService.get('/admin/stats').subscribe(
      (data: any) => {
        this.stats = data;
        this.loading = false;
      },
      error => {
        console.error('Error loading dashboard data', error);
        this.loading = false;
      }
    );
  }
}
```

---

## 9. RUNNING THE ANGULAR ADMIN PANEL

### Development Server
```bash
cd /app/admin
ng serve --host 0.0.0.0 --port 4200
```

### Build for Production
```bash
ng build --configuration production
```

---

## 10. INTEGRATION WITH SUPERVISOR (Optional)

### Create supervisor config: `/etc/supervisor/conf.d/admin.conf`
```ini
[program:admin]
directory=/app/admin
command=ng serve --host 0.0.0.0 --port 4200
autostart=true
autorestart=true
stderr_logfile=/var/log/supervisor/admin.err.log
stdout_logfile=/var/log/supervisor/admin.out.log
user=root
```

### Reload supervisor
```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start admin
```

---

## 11. TESTING

### Unit Tests
```bash
ng test
```

### E2E Tests
```bash
ng e2e
```

---

## 12. DEPLOYMENT CHECKLIST

- [ ] Environment variables configured
- [ ] Backend API running and accessible
- [ ] CORS configured on backend
- [ ] OAuth credentials set up (Google, GitHub)
- [ ] Database migrations run
- [ ] SSL certificates installed (production)
- [ ] Admin user created in database
- [ ] All routes tested
- [ ] Authentication flow tested
- [ ] CRUD operations tested

---

## NEXT STEPS

1. **Setup Angular project** using commands above
2. **Implement authentication** (login, OAuth, guards)
3. **Create admin pages** for each entity (skills, projects, etc.)
4. **Connect to Java backend** APIs
5. **Test thoroughly** with real data
6. **Deploy** to production

---

## NOTES

- The Angular admin panel should be a **separate application** from the React client
- Use **Angular Material** for UI components for consistency
- Implement **role-based access control** (RBAC) on both frontend and backend
- All admin APIs should be **protected** and require authentication
- Use **reactive forms** for better validation and user experience
- Implement **loading states** and **error handling** throughout
- Add **confirmation dialogs** for destructive actions (delete)
- Log all admin actions for **audit trail**

---

This setup guide provides everything needed to build the Angular admin panel. Once the Java backend is ready, the admin panel can be quickly developed and integrated.
