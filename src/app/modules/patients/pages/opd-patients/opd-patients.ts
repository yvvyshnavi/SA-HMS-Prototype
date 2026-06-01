import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Medicine {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface UploadedFile {
  name: string;
  size: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './opd-patients.html',
  
})
export class OpdPatientsComponent {
  // Hardcoded patient mock dataset structure 
  patientData = {
    mrNo: 'UMR20091700069',
    name: 'Mr John Doe',
    ageGender: '50 Year(s) / Male',
    phone: '9345989234',
    address: '14B, SAI NAGAR COLONY, GANDHI NAGAR, 3RD CROSS STREET ADYAR, CHENNAI, TAMIL NADU, 600020[1,2]',
    visitType: 'NORMAL',
    visitDateTime: '08-Apr-2023, 09:11 AM',
    consultNo: 'OP397420975',
    consultDoctor: 'Dr V. M SHEKAR REDDY',
    doctorQualifications: 'MBBS, DNB (GEN SURGERY), MNAMS (GEN SURGERY) CONSULTANT OF GENERAL AND GI SURGEON',
    regdNo: '48305',
    caseUmrNo: 'UMR2008934522',
    caseDate: '08-Apr-2023',
    caseConsultNo: 'OP234522335567'
  };

  // Dropdown lists arrays configurations
  relations = ['Wife', 'Mother', 'Father', 'Sibling'];
  allergyOptions = ['Known / Unknown', 'Penicillin', 'Sulfa Drugs', 'No Known Allergies'];
  familyHistoryOptions = ['Negative / Unknown', 'Diabetes Mellitus', 'Hypertension', 'Cardiovascular Disease'];
  ptTypes = ['General', 'Emergency', 'VIP', 'Staff'];
  doctors = ['Walk-in', 'Dr. External Referral', 'Emergency Call Room'];
  habits = ['Cachectic / Thin / Average Built / Obese / Normal', 'Thin', 'Average Built', 'Obese', 'Normal'];
  psychologicalOptions = ['Normal / Any Psychological Problem', 'Anxiety', 'Depressed Mood'];

  // Form field variables definitions
  uploadedFiles: UploadedFile[] = [];
  prescription: Medicine[] = [
    { id: 1, name: 'Tab. Paracetamol 650mg', dosage: '1 Tablet', frequency: 'Twice a day', duration: '5 Days', instructions: 'After food' },
    { id: 2, name: 'Cap. Amoxicillin 500mg', dosage: '1 Capsule', frequency: 'Trice a day', duration: '5 Days', instructions: 'After food' },
    { id: 3, name: 'Tab. Pantoprazole 40mg', dosage: '1 Tablet', frequency: 'Once a day', duration: '10 Days', instructions: 'Before breakfast' }
  ];

  private formatFileSize(size: number): string {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const files = input?.files;

    if (!files || files.length === 0) {
      return;
    }

    for (const file of Array.from(files)) {
      this.uploadedFiles.push({
        name: file.name,
        size: this.formatFileSize(file.size)
      });
    }
    input.value = '';
  }

  removeFile(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  onClearForm(): void {
    if (confirm('Are you sure you want to completely clear the document uploads?')) {
      this.uploadedFiles = [];
    }
  }

  onSaveDraft(): void {
    alert('Form data progress successfully saved locally.');
  }

  onPrint(): void {
    window.print();
  }

  onSaveAndClose(): void {
    alert('Patient vital tracking record updated successfully.');
  }

  onSaveAndPrint(): void {
    alert('Saving form modifications...');
    setTimeout(() => {
      window.print();
    }, 300);
  }
}