import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Client } from '../models/project.model';
import { PastEmployment, Certification } from '../models/common.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  constructor(private apiService: ApiService) {}

  getAll(): Observable<Client[]> {
    return this.apiService.get<Client[]>('/clients');
  }

  create(client: Client): Observable<Client> {
    return this.apiService.post<Client>('/admin/clients', client);
  }

  update(id: number, client: Client): Observable<Client> {
    return this.apiService.put<Client>(`/admin/clients/${id}`, client);
  }

  delete(id: number): Observable<any> {
    return this.apiService.delete(`/admin/clients/${id}`);
  }
}

@Injectable({
  providedIn: 'root'
})
export class EmploymentService {
  constructor(private apiService: ApiService) {}

  getAll(): Observable<PastEmployment[]> {
    return this.apiService.get<PastEmployment[]>('/employment');
  }

  create(employment: PastEmployment): Observable<PastEmployment> {
    return this.apiService.post<PastEmployment>('/admin/employment', employment);
  }

  update(id: number, employment: PastEmployment): Observable<PastEmployment> {
    return this.apiService.put<PastEmployment>(`/admin/employment/${id}`, employment);
  }

  delete(id: number): Observable<any> {
    return this.apiService.delete(`/admin/employment/${id}`);
  }
}

@Injectable({
  providedIn: 'root'
})
export class CertificationService {
  constructor(private apiService: ApiService) {}

  getAll(): Observable<Certification[]> {
    return this.apiService.get<Certification[]>('/certifications');
  }

  create(cert: Certification): Observable<Certification> {
    return this.apiService.post<Certification>('/admin/certifications', cert);
  }

  update(id: number, cert: Certification): Observable<Certification> {
    return this.apiService.put<Certification>(`/admin/certifications/${id}`, cert);
  }

  delete(id: number): Observable<any> {
    return this.apiService.delete(`/admin/certifications/${id}`);
  }
}