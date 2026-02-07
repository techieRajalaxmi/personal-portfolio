import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UiSettingsService } from '../../core/services/ui-settings.service';
import { UISettings } from '../../core/models/security.model';

@Component({
  selector: 'app-ui-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>UI Settings</h1>
          <p>Customize theme and layout</p>
        </div>
      </div>

      <form class="card" *ngIf="settings" (ngSubmit)="save()">
        <div class="form-grid">
          <div class="form-group">
            <label>Theme</label>
            <select class="form-control" [(ngModel)]="settings.theme" name="theme">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div class="form-group">
            <label>Layout</label>
            <select class="form-control" [(ngModel)]="settings.layout" name="layout">
              <option value="default">Default</option>
              <option value="compact">Compact</option>
            </select>
          </div>
          <div class="form-group">
            <label>Navbar Style</label>
            <input class="form-control" [(ngModel)]="settings.navbarStyle" name="navbarStyle" />
          </div>
          <div class="form-group">
            <label>Sidebar Style</label>
            <input class="form-control" [(ngModel)]="settings.sidebarStyle" name="sidebarStyle" />
          </div>
          <div class="form-group">
            <label>Footer Style</label>
            <input class="form-control" [(ngModel)]="settings.footerStyle" name="footerStyle" />
          </div>
          <div class="form-group">
            <label>Button Style</label>
            <input class="form-control" [(ngModel)]="settings.buttonStyle" name="buttonStyle" />
          </div>
          <div class="form-group">
            <label>
              <input type="checkbox" [(ngModel)]="settings.animationsEnabled" name="animationsEnabled" />
              Enable animations
            </label>
          </div>
        </div>
        <button class="btn btn-primary" type="submit">Save Settings</button>
      </form>
    </div>
  `
})
export class UiSettingsComponent implements OnInit {
  settings?: UISettings;

  constructor(private uiSettingsService: UiSettingsService) {}

  ngOnInit(): void {
    this.uiSettingsService.getSettings().subscribe((data) => {
      this.settings = data;
    });
  }

  save(): void {
    if (!this.settings) return;
    this.uiSettingsService.updateSettings(this.settings).subscribe((data) => {
      this.settings = data;
    });
  }
}
