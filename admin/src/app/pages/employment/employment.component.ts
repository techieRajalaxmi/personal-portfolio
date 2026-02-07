import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employment',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="page-container"><h1>Employment Management</h1><p>CRUD interface - Use Projects component as template</p></div>',
  styles: ['.page-container { padding: 32px; }']
})
export class EmploymentComponent {}