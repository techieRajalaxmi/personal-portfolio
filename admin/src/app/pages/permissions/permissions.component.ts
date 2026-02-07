import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PermissionService } from '../../core/services/permission.service';
import { Permission } from '../../core/models/security.model';

@Component({
  selector: 'app-permissions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Permissions</h1>
          <p>Manage RBAC permissions</p>
        </div>
      </div>

      <form class="card" (ngSubmit)="createPermission()">
        <div class="form-grid">
          <div class="form-group">
            <label>Permission Name</label>
            <input class="form-control" [(ngModel)]="newPermission.permissionName" name="permissionName" required />
          </div>
          <div class="form-group">
            <label>Description</label>
            <input class="form-control" [(ngModel)]="newPermission.description" name="description" />
          </div>
        </div>
        <button class="btn btn-primary" type="submit">Add Permission</button>
      </form>

      <div class="table-wrapper" *ngIf="permissions.length > 0">
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let permission of permissions">
              <td>{{ permission.permissionName }}</td>
              <td>{{ permission.description }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class PermissionsComponent implements OnInit {
  permissions: Permission[] = [];
  newPermission: Permission = { permissionName: '', description: '' };

  constructor(private permissionService: PermissionService) {}

  ngOnInit(): void {
    this.loadPermissions();
  }

  loadPermissions(): void {
    this.permissionService.getPermissions().subscribe((data) => {
      this.permissions = data;
    });
  }

  createPermission(): void {
    this.permissionService.createPermission(this.newPermission).subscribe(() => {
      this.newPermission = { permissionName: '', description: '' };
      this.loadPermissions();
    });
  }
}
