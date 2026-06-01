import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ward-allocation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="appointments-container">
      <div class="page-header">
        <h1>Ward Allocation</h1>
        <p>Manage and view ward allocations</p>
      </div>
      <div class="content">
        <p>Ward allocation content will be displayed here</p>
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
export class WardAllocationComponent { }
