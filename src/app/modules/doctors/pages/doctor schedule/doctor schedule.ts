import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-schedule',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="doctor-schedule-container">
      <div class="page-header">
        <h1>Doctor Schedule</h1>
        <p>View and manage doctor schedules</p>
      </div>
      <div class="content">
        <p>Doctor schedule content will be displayed here</p>
      </div>
    </div>
  `,
  styles: [`
    .doctor-schedule-container {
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
export class DoctorScheduleComponent { }
