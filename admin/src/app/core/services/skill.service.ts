import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Skill } from '../models/common.model';

@Injectable({
  providedIn: 'root'
})
export class SkillService {
  constructor(private apiService: ApiService) {}

  getAll(category?: string): Observable<Skill[]> {
    const params = category ? { category } : {};
    return this.apiService.get<Skill[]>('/skills', params);
  }

  getById(id: number): Observable<Skill> {
    return this.apiService.get<Skill>(`/skills/${id}`);
  }

  create(skill: Skill): Observable<Skill> {
    return this.apiService.post<Skill>('/admin/skills', skill);
  }

  update(id: number, skill: Skill): Observable<Skill> {
    return this.apiService.put<Skill>(`/admin/skills/${id}`, skill);
  }

  delete(id: number): Observable<any> {
    return this.apiService.delete(`/admin/skills/${id}`);
  }
}