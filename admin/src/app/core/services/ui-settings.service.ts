import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { UISettings } from '../models/security.model';

@Injectable({
  providedIn: 'root'
})
export class UiSettingsService {
  constructor(private apiService: ApiService) {}

  getSettings(): Observable<UISettings> {
    return this.apiService.get<UISettings>('/user/settings');
  }

  updateSettings(settings: UISettings): Observable<UISettings> {
    return this.apiService.put<UISettings>('/user/settings', settings);
  }
}
