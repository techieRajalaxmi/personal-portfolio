import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { ProjectService } from '../../core/services/project.service';
import { SkillService } from '../../core/services/skill.service';
import { ClientService, EmploymentService } from '../../core/services/data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <div class="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your portfolio.</p>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner-large"></div>
        <p>Loading dashboard data...</p>
      </div>

      <div *ngIf="!loading" class="dashboard-content">
        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-card projects">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3>{{stats.totalProjects || 0}}</h3>
              <p>Total Projects</p>
              <a routerLink="/projects" class="stat-link">Manage →</a>
            </div>
          </div>

          <div class="stat-card skills">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 1v6m0 6v6m9.66-9L16 12l-4.66 2.69M2.34 15l5.66-3L12 9.31"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3>{{stats.totalSkills || 0}}</h3>
              <p>Skills</p>
              <a routerLink="/skills" class="stat-link">Manage →</a>
            </div>
          </div>

          <div class="stat-card clients">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3>{{stats.totalClients || 0}}</h3>
              <p>Clients</p>
              <a routerLink="/clients" class="stat-link">Manage →</a>
            </div>
          </div>

          <div class="stat-card employment">
            <div class="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3>{{stats.totalEmployment || 0}}</h3>
              <p>Employment Records</p>
              <a routerLink="/employment" class="stat-link">Manage →</a>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions-section">
          <h2>Quick Actions</h2>
          <div class="quick-actions-grid">
            <a routerLink="/projects" class="action-card">
              <div class="action-icon">📁</div>
              <h3>Add Project</h3>
              <p>Create a new portfolio project</p>
            </a>
            <a routerLink="/skills" class="action-card">
              <div class="action-icon">⚙️</div>
              <h3>Add Skill</h3>
              <p>Add a new technical skill</p>
            </a>
            <a routerLink="/clients" class="action-card">
              <div class="action-icon">🏢</div>
              <h3>Add Client</h3>
              <p>Register a new client</p>
            </a>
            <a routerLink="/employment" class="action-card">
              <div class="action-icon">💼</div>
              <h3>Add Employment</h3>
              <p>Add work experience</p>
            </a>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="recent-activity">
          <h2>System Information</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Status</span>
              <span class="info-value status-active">Active</span>
            </div>
            <div class="info-item">
              <span class="info-label">Last Updated</span>
              <span class="info-value">{{currentDate}}</span>
            </div>
            <div class="info-item">
              <span class="info-label">API Health</span>
              <span class="info-value status-healthy">Healthy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 32px;
    }

    .dashboard-header {
      margin-bottom: 32px;
    }

    .dashboard-header h1 {
      font-size: 32px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 8px 0;
    }

    .dashboard-header p {
      color: #6b7280;
      font-size: 16px;
      margin: 0;
    }

    .loading {
      text-align: center;
      padding: 60px 20px;
    }

    .spinner-large {
      width: 48px;
      height: 48px;
      border: 4px solid #f3f4f6;
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 20px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: white;
      border-radius: 16px;
      padding: 24px;
      border: 1px solid #e5e7eb;
      display: flex;
      gap: 20px;
      transition: all 0.3s;
    }

    .stat-card:hover {
      box-shadow: 0 10px 25px rgba(0,0,0,0.05);
      transform: translateY(-2px);
    }

    .stat-icon {
      width: 64px;
      height: 64px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .stat-card.projects .stat-icon {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .stat-card.skills .stat-icon {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
    }

    .stat-card.clients .stat-icon {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      color: white;
    }

    .stat-card.employment .stat-icon {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
      color: white;
    }

    .stat-content {
      flex: 1;
    }

    .stat-content h3 {
      font-size: 32px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 4px 0;
    }

    .stat-content p {
      color: #6b7280;
      font-size: 14px;
      margin: 0 0 8px 0;
    }

    .stat-link {
      color: #667eea;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: color 0.2s;
    }

    .stat-link:hover {
      color: #5568d3;
    }

    .quick-actions-section {
      margin-bottom: 32px;
    }

    .quick-actions-section h2 {
      font-size: 24px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 20px 0;
    }

    .quick-actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
    }

    .action-card {
      background: white;
      border: 2px dashed #e5e7eb;
      border-radius: 12px;
      padding: 24px;
      text-align: center;
      text-decoration: none;
      transition: all 0.3s;
      cursor: pointer;
    }

    .action-card:hover {
      border-color: #667eea;
      background: #f9fafb;
    }

    .action-icon {
      font-size: 36px;
      margin-bottom: 12px;
    }

    .action-card h3 {
      font-size: 18px;
      font-weight: 600;
      color: #1a1a1a;
      margin: 0 0 8px 0;
    }

    .action-card p {
      color: #6b7280;
      font-size: 14px;
      margin: 0;
    }

    .recent-activity {
      background: white;
      border-radius: 16px;
      padding: 24px;
      border: 1px solid #e5e7eb;
    }

    .recent-activity h2 {
      font-size: 20px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 20px 0;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .info-label {
      color: #6b7280;
      font-size: 14px;
      font-weight: 500;
    }

    .info-value {
      color: #1a1a1a;
      font-size: 16px;
      font-weight: 600;
    }

    .status-active, .status-healthy {
      color: #059669;
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats: any = {};
  loading = true;
  currentDate = new Date().toLocaleDateString();

  constructor(
    private apiService: ApiService,
    private projectService: ProjectService,
    private skillService: SkillService,
    private clientService: ClientService,
    private employmentService: EmploymentService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    
    // Try to get stats from admin endpoint
    this.apiService.get<any>('/admin/stats').subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
      },
      error: () => {
        // Fallback: Load data individually
        this.loadDataIndividually();
      }
    });
  }

  private loadDataIndividually(): void {
    Promise.all([
      this.projectService.getAll().toPromise(),
      this.skillService.getAll().toPromise(),
      this.clientService.getAll().toPromise(),
      this.employmentService.getAll().toPromise()
    ]).then(([projects, skills, clients, employment]) => {
      this.stats = {
        totalProjects: projects?.length || 0,
        totalSkills: skills?.length || 0,
        totalClients: clients?.length || 0,
        totalEmployment: employment?.length || 0
      };
      this.loading = false;
    }).catch(error => {
      console.error('Error loading dashboard data', error);
      this.stats = {
        totalProjects: 0,
        totalSkills: 0,
        totalClients: 0,
        totalEmployment: 0
      };
      this.loading = false;
    });
  }
}
