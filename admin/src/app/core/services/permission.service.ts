import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Permission } from '../models/security.model';

@Injectable({
  providedIn: 'root'
})
export class PermissionService {
  constructor(private apiService: ApiService) {}

  getPermissions(): Observable<Permission[]> {
    return this.apiService.get<Permission[]>('/admin/permissions');
  }

  createPermission(permission: Permission): Observable<Permission> {
    return this.apiService.post<Permission>('/admin/permissions', permission);
  }
}
