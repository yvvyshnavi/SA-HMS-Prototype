import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ventilators',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ventilators-container">
      <div class="page-header">
        <h1>Ventilators</h1>
        <p>View and manage ventilators</p>
      </div>
      <div class="content">
        <p>Ventilators content will be displayed here</p>
      </div>
    </div>
  `,
  styles: [`
    .ventilators-container {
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
export class VentilatorsComponent { }
