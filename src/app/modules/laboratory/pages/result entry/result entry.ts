import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TestParameter {
  name: string;
  result: string;
  unit: string;
  referenceRange: string;
  bioRefInterval: string;
  method: string;
  flag: 'N' | 'H' | 'L' | 'C';
  previousValue: string;
}

interface OrderTest {
  id: number;
  name: string;
  code: 'CBC' | 'LFT' | 'BSF';
  status: 'In Progress' | 'Pending';
}

interface HistoryEntry {
  date: string;
  time: string;
  operator: string;
  action: string;
  details?: string;
}

@Component({
  selector: 'app-report-entry',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './result entry.html',
  styleUrls: ['./result entry.css']
})
export class ResultEntryComponent {
  // Application Workstate Variables
  activeTab: 'CBC' | 'LFT' | 'BSF' = 'CBC';
  technicianRemarks: string = '';
  internalNotes: string = '';
  verifierComment: string = '';
  selectedFileName: string = '';
  
  // History Modal View Engine State
  isHistoryModalOpen: boolean = false;

  // Patient Info Module Bindings
  patientData = {
    name: 'Mahesh Babu',
    ageGender: '35 Y / Male',
    uhid: 'UHID234567434',
    opNumber: 'OP4567865432',
    mobile: '9354325667'
  };

  // Order Details Module Bindings
  orderData = {
    accessionNo: 'BN0192534634',
    orderDate: '19 May 2026   09 : 15 AM',
    sampleCollected: '19 May 2026   10 : 30 AM',
    sampleType: 'Blood',
    collectionCenter: 'Phlebotomy Room'
  };

  // Live Test Registration Array
  orderTests: OrderTest[] = [
    { id: 1, name: 'Complete Blood Count (CBC)', code: 'CBC', status: 'In Progress' },
    { id: 2, name: 'Liver Function Test (LFT)', code: 'LFT', status: 'Pending' },
    { id: 3, name: 'Blood Sugar Fasting (BSF)', code: 'BSF', status: 'Pending' }
  ];

  // Dynamic Parameter Matrices per Test Group (with 2 rows added to CBC parameters)
  cbcParameters: TestParameter[] = [
    { name: 'Hemoglobin (Hb)', result: '13.2', unit: 'g/dL', referenceRange: '13.0 - 17.0', bioRefInterval: '13.0 - 17.0 g/dL', method: 'Photometry', flag: 'N', previousValue: '14.1' },
    { name: 'Total WBC Count', result: '7800', unit: '/uL', referenceRange: '4000 - 11000', bioRefInterval: '4000 - 11000 /uL', method: 'Impedance', flag: 'N', previousValue: '8200' },
    { name: 'RBC Count', result: '4.52', unit: 'million/uL', referenceRange: '4.50 - 5.90', bioRefInterval: '4.50 - 5.90 M/uL', method: 'Hydrodynamic Focusing', flag: 'N', previousValue: '4.65' },
    { name: 'Packed Cell Volume', result: '41.0', unit: '%', referenceRange: '40 - 50', bioRefInterval: '40.0 - 50.0 %', method: 'Cumulative Pulse Height', flag: 'N', previousValue: '42.2' },
    { name: 'MCV', result: '90.7', unit: 'fL', referenceRange: '80 - 100', bioRefInterval: '80.0 - 100.0 fL', method: 'Calculated', flag: 'N', previousValue: '89.4' },
    { name: 'MCH', result: '29.2', unit: 'pg', referenceRange: '27 - 32', bioRefInterval: '27.0 - 32.0 pg', method: 'Calculated', flag: 'N', previousValue: '29.8' },
    { name: 'Platelet Count', result: '1.45', unit: 'Lakh/uL', referenceRange: '1.5 - 4.5', bioRefInterval: '1.50 - 4.50 Lakh/uL', method: 'Impedance', flag: 'L', previousValue: '1.60' },
    { name: 'Neutrophils', result: '55', unit: '%', referenceRange: '40 - 70', bioRefInterval: '40.0 - 70.0 %', method: 'Flow Cytometry', flag: 'N', previousValue: '58' },
    { name: 'Lymphocytes', result: '38', unit: '%', referenceRange: '20 - 45', bioRefInterval: '20.0 - 45.0 %', method: 'Flow Cytometry', flag: 'N', previousValue: '35' },
    // New Row 1 Added
    { name: 'Platelet Crit (PCT)', result: '0.16', unit: '%', referenceRange: '0.16 - 0.47', bioRefInterval: '0.16 - 0.47 %', method: 'Calculated', flag: 'N', previousValue: '0.18' },
    // New Row 2 Added
    { name: 'Mean Platelet Volume (MPV)', result: '11.2', unit: 'fL', referenceRange: '9.0 - 13.0', bioRefInterval: '9.0 - 13.0 fL', method: 'Sizing Histogram', flag: 'N', previousValue: '10.8' }
  ];

  lftParameters: TestParameter[] = [
    { name: 'Bilirubin Total', result: '1.1', unit: 'mg/dL', referenceRange: '0.2 - 1.2', bioRefInterval: '0.2 - 1.2 mg/dL', method: 'Spectrophotometry', flag: 'N', previousValue: '0.9' },
    { name: 'SGOT (AST)', result: '45', unit: 'U/L', referenceRange: '0 - 40', bioRefInterval: '0 - 40 U/L', method: 'Kinetic UV', flag: 'H', previousValue: '38' },
    { name: 'SGPT (ALT)', result: '58', unit: 'U/L', referenceRange: '0 - 45', bioRefInterval: '0 - 45 U/L', method: 'Kinetic UV', flag: 'H', previousValue: '41' },
    { name: 'Alkaline Phosphatase', result: '115', unit: 'U/L', referenceRange: '40 - 129', bioRefInterval: '40 - 129 U/L', method: 'pNP Substrate', flag: 'N', previousValue: '110' }
  ];

  bsfParameters: TestParameter[] = [
    { name: 'Fasting Blood Sugar', result: '142', unit: 'mg/dL', referenceRange: '70 - 100', bioRefInterval: '70 - 100 mg/dL', method: 'Hexokinase', flag: 'C', previousValue: '112' }
  ];

  // Audit Logs Dictionary mapping to Active Panel contexts
  historyLogMatrix: Record<'CBC' | 'LFT' | 'BSF', HistoryEntry[]> = {
    CBC: [
      { date: '19 May 2026', time: '09 : 15 AM', operator: 'Tech Rahul', action: 'Initial Entry', details: 'Entered basic parameters count.' },
      { date: '19 May 2026', time: '09 : 15 AM', operator: 'Tech Rahul', action: 'Modification', details: 'Updated Platelet Count parameter index value.' },
      { date: '19 May 2026', time: '09 : 15 AM', operator: 'Tech Rahul', action: 'Verification Step', details: 'Marked flagged rows accordingly.' }
    ],
    LFT: [
      { date: '19 May 2026', time: '11 : 02 AM', operator: 'Tech Sumeet', action: 'Draft Saved', details: 'Liver panel values imported from biochemistry scanner.' }
    ],
    BSF: [
      { date: '19 May 2026', time: '07 : 30 AM', operator: 'Tech Rahul', action: 'Critical Flagged', details: 'Fasting level registered critical limit exception alert.' }
    ]
  };

  getActiveParameters(): TestParameter[] {
    switch (this.activeTab) {
      case 'LFT': return this.lftParameters;
      case 'BSF': return this.bsfParameters;
      default: return this.cbcParameters;
    }
  }

  getActiveHistory(): HistoryEntry[] {
    return this.historyLogMatrix[this.activeTab] || [];
  }

  setTab(tabCode: 'CBC' | 'LFT' | 'BSF'): void {
    this.activeTab = tabCode;
  }

  onFileSelected(event: Event): void {
    const element = event.target as HTMLInputElement;
    if (element.files && element.files.length > 0) {
      this.selectedFileName = element.files[0].name;
    }
  }

  // Functional Interface Command Controllers
  openHistoryModal(): void {
    this.isHistoryModalOpen = true;
  }

  closeHistoryModal(): void {
    this.isHistoryModalOpen = false;
  }

  executeCancel(): void {
    if (confirm('Are you sure you want to discard current changes? All unsaved updates will be permanently lost.')) {
      this.technicianRemarks = '';
      this.internalNotes = '';
      this.verifierComment = '';
      this.selectedFileName = '';
    }
  }

  executeVerificationSubmit(): void {
    const activeParams = this.getActiveParameters();
    const criticallyFlaggedCount = activeParams.filter(p => p.flag === 'C').length;
    
    let userWarningMsg = `Are you sure you want to submit the ${this.activeTab} profile metrics for verification review?`;
    if (criticallyFlaggedCount > 0) {
      userWarningMsg = `⚠️ ALERT: ${criticallyFlaggedCount} parameter values are flagged as CRITICAL. Proceed with urgent lab supervisor escalation verification request?`;
    }

    if (confirm(userWarningMsg)) {
      alert(`Success: ${this.activeTab} workspace telemetry transmitted securely to diagnostic supervisors registry queue.`);
    }
  }

  // UI Theme Resolution Utility Matrix Controllers
  getFlagSelectClasses(flag: 'N' | 'H' | 'L' | 'C'): string {
    const base = 'w-24 rounded border px-2 py-1 text-center text-xs font-bold focus:outline-none focus:ring-1 focus:ring-[#3e7d99] ';
    switch (flag) {
      case 'H': return base + 'bg-[#fff7ed] text-[#c2410c] border-[#ffedd5]';
      case 'L': return base + 'bg-[#fef2f2] text-[#dc2626] border-[#fee2e2]';
      case 'C': return base + 'bg-[#faf5ff] text-[#7e22ce] border-[#f3e8ff] animate-pulse';
      default: return base + 'bg-[#f0fdf4] text-[#16a34a] border-[#dcfce7]';
    }
  }

  getRowBgClass(flag: 'N' | 'H' | 'L' | 'C'): string {
    switch (flag) {
      case 'H': return 'bg-[#fffaf0] hover:bg-[#fff5e6] transition-colors duration-150';
      case 'L': return 'bg-[#fff5f5] hover:bg-[#ffebeb] transition-colors duration-150';
      case 'C': return 'bg-[#faf5ff] hover:bg-[#f3e8ff] transition-colors duration-150';
      default: return 'bg-white hover:bg-slate-50 transition-colors duration-150';
    }
  }
}