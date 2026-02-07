import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillService } from '../../core/services/skill.service';
import { Skill } from '../../core/models/common.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Skills Management</h1>
          <p>Manage your technical skills</p>
        </div>
        <button class="btn btn-primary" (click)="openModal()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Skill
        </button>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading skills...</p>
      </div>

      <div *ngIf="!loading && skills.length > 0" class="skills-grid">
        <div *ngFor="let skill of skills" class="skill-card">
          <div class="skill-icon">
            <img [src]="skill.iconUrl" [alt]="skill.name" *ngIf="skill.iconUrl">
            <span *ngIf="!skill.iconUrl">{{skill.name.charAt(0)}}</span>
          </div>
          <div class="skill-content">
            <h3>{{skill.name}}</h3>
            <span class="skill-category">{{skill.category}}</span>
            <div class="skill-progress">
              <div class="progress-bar" [style.width.%]="skill.proficiencyLevel"></div>
            </div>
            <span class="skill-level">{{skill.proficiencyLevel}}%</span>
          </div>
          <div class="skill-actions">
            <button class="icon-btn" (click)="editSkill(skill)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button class="icon-btn delete" (click)="deleteSkill(skill)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="modal" *ngIf="showModal" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>{{editMode ? 'Edit Skill' : 'Add New Skill'}}</h2>
            <button class="close-btn" (click)="closeModal()">×</button>
          </div>
          <form #skillForm="ngForm" (ngSubmit)="saveSkill()">
            <div class="form-group">
              <label>Skill Name *</label>
              <input type="text" [(ngModel)]="currentSkill.name" name="name" required class="form-control">
            </div>
            <div class="form-group">
              <label>Category *</label>
              <select [(ngModel)]="currentSkill.category" name="category" required class="form-control">
                <option value="">Select category</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="DevOps">DevOps</option>
                <option value="Cloud">Cloud</option>
              </select>
            </div>
            <div class="form-group">
              <label>Proficiency Level: {{currentSkill.proficiencyLevel}}%</label>
              <input type="range" [(ngModel)]="currentSkill.proficiencyLevel" name="proficiency" min="0" max="100" class="form-range">
            </div>
            <div class="form-group">
              <label>Icon URL</label>
              <input type="url" [(ngModel)]="currentSkill.iconUrl" name="iconUrl" class="form-control">
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="closeModal()">Cancel</button>
              <button type="submit" class="btn btn-primary" [disabled]="!skillForm.form.valid">Save</button>
            </div>
          </form>
        </div>
      </div>

      <div class="toast" *ngIf="showSuccess">✓ {{successMessage}}</div>
    </div>
  `,
  styles: [`
    .page-container { padding: 32px; }
    .page-header { display: flex; justify-content: space-between; margin-bottom: 32px; }
    .page-header h1 { font-size: 28px; font-weight: 700; margin: 0 0 8px 0; }
    .btn { padding: 12px 24px; border: none; border-radius: 8px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
    .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
    .loading { text-align: center; padding: 80px 20px; }
    .spinner { width: 40px; height: 40px; border: 4px solid #f3f4f6; border-top-color: #667eea; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 20px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .skill-card { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e5e7eb; display: flex; gap: 16px; align-items: center; }
    .skill-icon { width: 48px; height: 48px; border-radius: 8px; background: #f3f4f6; display: flex; align-items: center; justify-content: center; }
    .skill-icon img { width: 40px; height: 40px; }
    .skill-content { flex: 1; }
    .skill-content h3 { font-size: 16px; font-weight: 600; margin: 0 0 4px 0; }
    .skill-category { font-size: 12px; color: #6b7280; }
    .skill-progress { height: 6px; background: #e5e7eb; border-radius: 3px; margin: 8px 0; }
    .progress-bar { height: 100%; background: #667eea; border-radius: 3px; transition: width 0.3s; }
    .skill-level { font-size: 14px; font-weight: 600; color: #667eea; }
    .skill-actions { display: flex; gap: 8px; }
    .icon-btn { width: 32px; height: 32px; border: none; border-radius: 6px; background: #f3f4f6; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .icon-btn.delete { background: #fee; color: #ef4444; }
    .modal { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-content { background: white; border-radius: 16px; width: 90%; max-width: 500px; padding: 0; }
    .modal-header { padding: 24px; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; }
    .close-btn { border: none; background: none; font-size: 32px; cursor: pointer; }
    form { padding: 24px; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; font-weight: 500; margin-bottom: 8px; }
    .form-control, .form-range { width: 100%; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
    .form-range { padding: 0; }
    .modal-footer { display: flex; justify-content: flex-end; gap: 12px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
    .btn-secondary { background: white; color: #374151; border: 1px solid #e5e7eb; }
    .toast { position: fixed; bottom: 32px; right: 32px; background: #10b981; color: white; padding: 16px 24px; border-radius: 8px; z-index: 1001; }
  `]
})
export class SkillsComponent implements OnInit {
  skills: Skill[] = [];
  loading = true;
  showModal = false;
  editMode = false;
  showSuccess = false;
  successMessage = '';
  currentSkill: any = {};

  constructor(private skillService: SkillService) {}

  ngOnInit(): void {
    this.loadSkills();
  }

  loadSkills(): void {
    this.skillService.getAll().subscribe({
      next: (data) => { this.skills = data; this.loading = false; },
      error: () => this.loading = false
    });
  }

  openModal(): void {
    this.currentSkill = { name: '', category: '', proficiencyLevel: 50, iconUrl: '' };
    this.editMode = false;
    this.showModal = true;
  }

  editSkill(skill: Skill): void {
    this.currentSkill = { ...skill };
    this.editMode = true;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveSkill(): void {
    const operation = this.editMode
      ? this.skillService.update(this.currentSkill.id, this.currentSkill)
      : this.skillService.create(this.currentSkill);

    operation.subscribe({
      next: () => {
        this.showModal = false;
        this.loadSkills();
        this.successMessage = this.editMode ? 'Skill updated!' : 'Skill created!';
        this.showSuccess = true;
        setTimeout(() => this.showSuccess = false, 3000);
      }
    });
  }

  deleteSkill(skill: Skill): void {
    if (confirm(`Delete "${skill.name}"?`)) {
      this.skillService.delete(skill.id!).subscribe({
        next: () => {
          this.loadSkills();
          this.successMessage = 'Skill deleted!';
          this.showSuccess = true;
          setTimeout(() => this.showSuccess = false, 3000);
        }
      });
    }
  }
}
