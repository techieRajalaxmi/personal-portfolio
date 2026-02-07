import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../core/services/project.service';
import { ClientService } from '../../core/services/data.service';
import { Project, Client } from '../../core/models/project.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Projects Management</h1>
          <p>Manage your portfolio projects</p>
        </div>
        <button class="btn btn-primary" (click)="openModal()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Project
        </button>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading projects...</p>
      </div>

      <div *ngIf="!loading && projects.length === 0" class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
        </svg>
        <h3>No projects yet</h3>
        <p>Get started by adding your first project</p>
        <button class="btn btn-primary" (click)="openModal()">Add Project</button>
      </div>

      <div *ngIf="!loading && projects.length > 0" class="projects-grid">
        <div *ngFor="let project of projects" class="project-card">
          <div class="project-image">
            <img [src]="project.thumbnailUrl || 'https://via.placeholder.com/400x250'" [alt]="project.title">
            <div class="project-overlay">
              <button class="icon-btn" (click)="editProject(project)" title="Edit">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="icon-btn delete" (click)="deleteProject(project)" title="Delete">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
          <div class="project-content">
            <h3>{{project.title}}</h3>
            <p>{{project.description | slice:0:100}}{{project.description.length > 100 ? '...' : ''}}</p>
            <div class="project-tech">
              <span *ngFor="let tech of project.technologies.slice(0, 3)" class="tech-badge">{{tech}}</span>
              <span *ngIf="project.technologies.length > 3" class="tech-badge more">+{{project.technologies.length - 3}}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <div class="modal" *ngIf="showModal" (click)="closeModal($event)">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>{{editMode ? 'Edit Project' : 'Add New Project'}}</h2>
            <button class="close-btn" (click)="closeModal()">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          
          <form #projectForm="ngForm" (ngSubmit)="saveProject()">
            <div class="form-group">
              <label>Title *</label>
              <input type="text" [(ngModel)]="currentProject.title" name="title" required class="form-control">
            </div>

            <div class="form-group">
              <label>Description *</label>
              <textarea [(ngModel)]="currentProject.description" name="description" required rows="4" class="form-control"></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Category *</label>
                <select [(ngModel)]="currentProject.category" name="category" required class="form-control">
                  <option value="">Select category</option>
                  <option value="Web Application">Web Application</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Enterprise Application">Enterprise Application</option>
                  <option value="Data Analytics">Data Analytics</option>
                  <option value="AI/ML Application">AI/ML Application</option>
                  <option value="FinTech">FinTech</option>
                </select>
              </div>

              <div class="form-group">
                <label>Client</label>
                <select [(ngModel)]="selectedClientId" name="client" class="form-control">
                  <option [ngValue]="null">No client</option>
                  <option *ngFor="let client of clients" [ngValue]="client.id">{{client.name}}</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label>Thumbnail URL</label>
              <input type="url" [(ngModel)]="currentProject.thumbnailUrl" name="thumbnailUrl" class="form-control">
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Live Demo URL</label>
                <input type="url" [(ngModel)]="currentProject.liveDemoUrl" name="liveDemoUrl" class="form-control">
              </div>

              <div class="form-group">
                <label>Source Code URL</label>
                <input type="url" [(ngModel)]="currentProject.sourceCodeUrl" name="sourceCodeUrl" class="form-control">
              </div>
            </div>

            <div class="form-group">
              <label>Technologies (comma separated) *</label>
              <input type="text" [(ngModel)]="technologiesString" name="technologies" required class="form-control" placeholder="React, Node.js, MongoDB">
            </div>

            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="closeModal()">Cancel</button>
              <button type="submit" class="btn btn-primary" [disabled]="saving || !projectForm.form.valid">
                <span *ngIf="saving" class="spinner-small"></span>
                {{saving ? 'Saving...' : 'Save Project'}}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Success Message -->
      <div class="toast" *ngIf="showSuccess">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        {{successMessage}}
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      padding: 32px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .page-header h1 {
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }

    .page-header p {
      color: #6b7280;
      margin: 0;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }

    .btn-secondary {
      background: white;
      color: #374151;
      border: 1px solid #e5e7eb;
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .loading, .empty-state {
      text-align: center;
      padding: 80px 20px;
    }

    .loading .spinner, .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f4f6;
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 20px;
    }

    .spinner-small {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .empty-state svg {
      color: #d1d5db;
      margin-bottom: 20px;
    }

    .empty-state h3 {
      font-size: 20px;
      margin-bottom: 8px;
    }

    .empty-state p {
      color: #6b7280;
      margin-bottom: 24px;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }

    .project-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #e5e7eb;
      transition: all 0.3s;
    }

    .project-card:hover {
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
      transform: translateY(-4px);
    }

    .project-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .project-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .project-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      opacity: 0;
      transition: opacity 0.3s;
    }

    .project-card:hover .project-overlay {
      opacity: 1;
    }

    .icon-btn {
      width: 40px;
      height: 40px;
      border: none;
      border-radius: 8px;
      background: white;
      color: #374151;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .icon-btn:hover {
      transform: scale(1.1);
    }

    .icon-btn.delete {
      background: #ef4444;
      color: white;
    }

    .project-content {
      padding: 20px;
    }

    .project-content h3 {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 8px 0;
    }

    .project-content p {
      color: #6b7280;
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 16px 0;
    }

    .project-tech {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .tech-badge {
      padding: 4px 12px;
      background: #f3f4f6;
      border-radius: 4px;
      font-size: 12px;
      color: #374151;
    }

    .tech-badge.more {
      background: #667eea;
      color: white;
    }

    .modal {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
      animation: fadeIn 0.2s;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      width: 100%;
      max-width: 700px;
      max-height: 90vh;
      overflow-y: auto;
      animation: slideUp 0.3s;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .modal-header {
      padding: 24px 24px 20px;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-header h2 {
      margin: 0;
      font-size: 24px;
    }

    .close-btn {
      width: 40px;
      height: 40px;
      border: none;
      background: none;
      cursor: pointer;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .close-btn:hover {
      background: #f3f4f6;
    }

    form {
      padding: 24px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      font-weight: 500;
      margin-bottom: 8px;
      font-size: 14px;
    }

    .form-control {
      width: 100%;
      padding: 12px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      font-size: 14px;
      transition: border-color 0.2s;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
    }

    textarea.form-control {
      resize: vertical;
      font-family: inherit;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding-top: 24px;
      border-top: 1px solid #e5e7eb;
    }

    .toast {
      position: fixed;
      bottom: 32px;
      right: 32px;
      background: #10b981;
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      gap: 12px;
      animation: slideIn 0.3s;
      z-index: 1001;
    }

    @keyframes slideIn {
      from {
        transform: translateX(400px);
      }
      to {
        transform: translateX(0);
      }
    }
  `]
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  clients: Client[] = [];
  loading = true;
  showModal = false;
  editMode = false;
  saving = false;
  showSuccess = false;
  successMessage = '';
  
  currentProject: any = {};
  selectedClientId: number | null = null;
  technologiesString = '';

  constructor(
    private projectService: ProjectService,
    private clientService: ClientService
  ) {}

  ngOnInit(): void {
    this.loadProjects();
    this.loadClients();
  }

  loadProjects(): void {
    this.loading = true;
    this.projectService.getAll().subscribe({
      next: (data) => {
        this.projects = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading projects', error);
        this.loading = false;
      }
    });
  }

  loadClients(): void {
    this.clientService.getAll().subscribe({
      next: (data) => {
        this.clients = data;
      },
      error: (error) => {
        console.error('Error loading clients', error);
      }
    });
  }

  openModal(): void {
    this.currentProject = {
      title: '',
      description: '',
      category: '',
      technologies: [],
      thumbnailUrl: '',
      liveDemoUrl: '',
      sourceCodeUrl: ''
    };
    this.selectedClientId = null;
    this.technologiesString = '';
    this.editMode = false;
    this.showModal = true;
  }

  editProject(project: Project): void {
    this.currentProject = { ...project };
    this.selectedClientId = project.client?.id || null;
    this.technologiesString = project.technologies.join(', ');
    this.editMode = true;
    this.showModal = true;
  }

  closeModal(event?: Event): void {
    this.showModal = false;
  }

  saveProject(): void {
    this.saving = true;
    
    // Parse technologies
    this.currentProject.technologies = this.technologiesString
      .split(',')
      .map(t => t.trim())
      .filter(t => t);
    
    // Set client
    if (this.selectedClientId) {
      this.currentProject.client = this.clients.find(c => c.id === this.selectedClientId);
    } else {
      this.currentProject.client = null;
    }

    const operation = this.editMode
      ? this.projectService.update(this.currentProject.id, this.currentProject)
      : this.projectService.create(this.currentProject);

    operation.subscribe({
      next: () => {
        this.saving = false;
        this.showModal = false;
        this.loadProjects();
        this.showSuccessMessage(this.editMode ? 'Project updated successfully!' : 'Project created successfully!');
      },
      error: (error) => {
        console.error('Error saving project', error);
        this.saving = false;
        alert('Error saving project. Please try again.');
      }
    });
  }

  deleteProject(project: Project): void {
    if (confirm(`Are you sure you want to delete "${project.title}"?`)) {
      this.projectService.delete(project.id!).subscribe({
        next: () => {
          this.loadProjects();
          this.showSuccessMessage('Project deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting project', error);
          alert('Error deleting project. Please try again.');
        }
      });
    }
  }

  showSuccessMessage(message: string): void {
    this.successMessage = message;
    this.showSuccess = true;
    setTimeout(() => {
      this.showSuccess = false;
    }, 3000);
  }
}
