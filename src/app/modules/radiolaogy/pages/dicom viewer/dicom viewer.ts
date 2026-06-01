import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dicom-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="appointments-container">
      <div class="page-header">
        <h1>DICOM Viewer</h1>
        <p>View and manage DICOM images</p>
      </div>
      <div class="content">
        <p>DICOM viewer content will be displayed here</p>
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
export class DicomViewerComponent { }
