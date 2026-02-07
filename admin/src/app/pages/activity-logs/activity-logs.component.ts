import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activity-logs',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="page-container"><h1>Activity Logs</h1><p>View system activity logs</p></div>',
  styles: ['.page-container { padding: 32px; }']
})
export class ActivityLogsComponent {}