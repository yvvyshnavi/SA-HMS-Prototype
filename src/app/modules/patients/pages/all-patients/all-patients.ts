import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-patients',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="patients-container">
      <div class="page-header">
        <h1>All Patients</h1>
        <p>View and manage all patients across all departments</p>
      </div>
      <div class="content">
        <p>All Patients list will be displayed here</p>
      </div>
    </div>
  `,
  styles: [`
    .patients-container {
      padding: 20px;
    }
    .page-header {
      margin-bottom: 20px;
    }
    .page-header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    .page-header p {
      margin: 5px 0 0 0;
      color: #666;
    }
  `]
})
export class AllPatientsComponent { }
