import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient-monitor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="patient-monitor-container">
      <div class="page-header">
        <h1>Patient Monitor</h1>
        <p>View and manage patient monitoring</p>
      </div>
      <div class="content">
        <p>Patient monitor content will be displayed here</p>
      </div>
    </div>
  `,
  styles: [`
    .patient-monitor-container {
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
export class PatientMonitorComponent { }
