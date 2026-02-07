import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  constructor(private apiService: ApiService) {}

  getAll(category?: string): Observable<Project[]> {
    const params = category ? { category } : {};
    return this.apiService.get<Project[]>('/projects', params);
  }

  getById(id: number): Observable<Project> {
    return this.apiService.get<Project>(`/projects/${id}`);
  }

  create(project: Project): Observable<Project> {
    return this.apiService.post<Project>('/admin/projects', project);
  }

  update(id: number, project: Project): Observable<Project> {
    return this.apiService.put<Project>(`/admin/projects/${id}`, project);
  }

  delete(id: number): Observable<any> {
    return this.apiService.delete(`/admin/projects/${id}`);
  }
}