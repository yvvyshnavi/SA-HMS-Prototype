import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-x-ray',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="appointments-container">
      <div class="page-header">
        <h1>X-Ray</h1>
        <p>Manage and view X-ray information</p>
      </div>
      <div class="content">
        <p>X-Ray content will be displayed here</p>
      </div>
    </div>
  `,
  styles: [`
    .appointments-container {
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
export class XRayComponent { }
