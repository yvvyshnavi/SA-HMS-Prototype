// app.component.ts
import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface Patient {
  name: string;
  uhid: string;
  opNumber: string;
  age: number | null;
  gender: string;
  mobile: string;
  visitType: string;
  department: string;
  doctor: string;
}

export interface OrderDetails {
  dateTime: string;
  priority: string;
  sampleType: string;
  fasting: string;
  clinicalNotes: string;
  diagnosis: string;
  specialInstructions: string;
}

export interface Test {
  name: string;
  code: string;
  department: string;
  price: number;
}

export interface Package {
  name: string;
  tests: string[];
  price: number;
  testItems: Test[];
}

export interface BillingInfo {
  status: string;
  paymentMode: string;
  paymentDate: string;
}

export interface BarcodeInfo {
  accessionNo: string;
  number: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-lab-registration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lab-registration.html',
  styleUrls: ['./lab-registration.css'],
})
export class LabRegistrationComponent implements OnInit, AfterViewInit {
  @ViewChild('barcodeCanvas') barcodeCanvasRef!: ElementRef<HTMLCanvasElement>;

  // ── Search ──────────────────────────────────────────────────────────────────
  searchQuery = '';

  // ── Patient ─────────────────────────────────────────────────────────────────
  patient: Patient = {
    name: 'Mahesh Babu',
    uhid: 'UHID12345678',
    opNumber: 'OP987654321',
    age: 35,
    gender: 'Male',
    mobile: '8976541230',
    visitType: 'OP',
    department: 'Diagnostics',
    doctor: 'Dr. Namrata Shirodkar',
  };

  // ── Order ────────────────────────────────────────────────────────────────────
  order: OrderDetails = {
    dateTime: this.getTodayDateTimeLocal(),
    priority: 'Routine',
    sampleType: 'Blood',
    fasting: 'No',
    clinicalNotes: '',
    diagnosis: '',
    specialInstructions: '',
  };

  // ── Tests ────────────────────────────────────────────────────────────────────
  selectedTests: Test[] = [
    { name: 'Complete Blood Count', code: 'CBC', department: 'Hematology', price: 300 },
    { name: 'Liver Function Test', code: 'LFT', department: 'Biochemistry', price: 350 },
    { name: 'Blood Sugar Fasting', code: 'BSF', department: 'Biochemistry', price: 400 },
  ];

  availableTests: Test[] = [
    { name: 'Complete Blood Count', code: 'CBC', department: 'Hematology', price: 300 },
    { name: 'Liver Function Test', code: 'LFT', department: 'Biochemistry', price: 350 },
    { name: 'Blood Sugar Fasting', code: 'BSF', department: 'Biochemistry', price: 400 },
    { name: 'Thyroid Function Test', code: 'TFT', department: 'Endocrinology', price: 600 },
    { name: 'Urine Routine', code: 'UR', department: 'Microbiology', price: 150 },
    { name: 'Lipid Profile', code: 'LP', department: 'Biochemistry', price: 500 },
    { name: 'HbA1c', code: 'HBA1C', department: 'Biochemistry', price: 450 },
    { name: 'Kidney Function Test', code: 'KFT', department: 'Biochemistry', price: 400 },
    { name: 'Serum Creatinine', code: 'SC', department: 'Biochemistry', price: 200 },
    { name: 'PT / INR', code: 'PTINR', department: 'Hematology', price: 350 },
  ];

  availablePackages: Package[] = [
    {
      name: 'Basic Health Checkup',
      tests: ['CBC', 'BSF', 'UR'],
      price: 799,
      testItems: [
        { name: 'Complete Blood Count', code: 'CBC', department: 'Hematology', price: 300 },
        { name: 'Blood Sugar Fasting', code: 'BSF', department: 'Biochemistry', price: 400 },
        { name: 'Urine Routine', code: 'UR', department: 'Microbiology', price: 150 },
      ],
    },
    {
      name: 'Comprehensive Metabolic Panel',
      tests: ['LFT', 'KFT', 'LP', 'HBA1C'],
      price: 1499,
      testItems: [
        { name: 'Liver Function Test', code: 'LFT', department: 'Biochemistry', price: 350 },
        { name: 'Kidney Function Test', code: 'KFT', department: 'Biochemistry', price: 400 },
        { name: 'Lipid Profile', code: 'LP', department: 'Biochemistry', price: 500 },
        { name: 'HbA1c', code: 'HBA1C', department: 'Biochemistry', price: 450 },
      ],
    },
    {
      name: 'Thyroid & Diabetes Package',
      tests: ['TFT', 'HBA1C', 'BSF'],
      price: 999,
      testItems: [
        { name: 'Thyroid Function Test', code: 'TFT', department: 'Endocrinology', price: 600 },
        { name: 'HbA1c', code: 'HBA1C', department: 'Biochemistry', price: 450 },
        { name: 'Blood Sugar Fasting', code: 'BSF', department: 'Biochemistry', price: 400 },
      ],
    },
  ];

  // ── Billing ──────────────────────────────────────────────────────────────────
  discount = 0;

  billing: BillingInfo = {
    status: 'Paid',
    paymentMode: 'Cash',
    paymentDate: '19th May 2026  09:15 AM',
  };

  // ── Barcode ──────────────────────────────────────────────────────────────────
  barcode: BarcodeInfo = {
    accessionNo: 'BN010223856',
    number: '123456789',
  };

  // ── UI State ─────────────────────────────────────────────────────────────────
  summaryCollapsed = false;
  showTestModal = false;
  showPackageModal = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  private toastTimeout: ReturnType<typeof setTimeout> | null = null;

  // ── Lifecycle ────────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.order.dateTime = this.getTodayDateTimeLocal();
  }

  ngAfterViewInit(): void {
    // Auto-render barcode on load
    setTimeout(() => this.generateBarcode(), 200);
  }

  // ── Computed ─────────────────────────────────────────────────────────────────
  get totalAmount(): number {
    return this.selectedTests.reduce((sum, t) => sum + t.price, 0);
  }

  get tax(): number {
    return (this.totalAmount - this.discount) * 0.05;
  }

  get netAmount(): number {
    return this.totalAmount - this.discount + this.tax;
  }

  // ── Helpers ──────────────────────────────────────────────────────────────────
  private getTodayDateTimeLocal(): string {
    const now = new Date();
    // Format: YYYY-MM-DDTHH:MM
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  private showToast(message: string, type: 'success' | 'error' = 'success'): void {
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastMessage = message;
    this.toastType = type;
    this.toastTimeout = setTimeout(() => (this.toastMessage = ''), 3000);
  }

  // ── Actions ──────────────────────────────────────────────────────────────────

  onSearch(): void {
    if (!this.searchQuery.trim()) return;
    // Simulate patient lookup
    const mock = this.patient;
    if (
      this.searchQuery === mock.uhid ||
      this.searchQuery === mock.opNumber ||
      this.searchQuery === mock.mobile
    ) {
      this.showToast(`Patient found: ${mock.name}`);
    } else {
      this.showToast('No patient found for the given query.', 'error');
    }
  }

  newPatient(): void {
    this.patient = {
      name: '',
      uhid: '',
      opNumber: '',
      age: null,
      gender: '',
      mobile: '',
      visitType: 'OP',
      department: 'Diagnostics',
      doctor: '',
    };
    this.selectedTests = [];
    this.discount = 0;
    this.showToast('New patient form ready.');
  }

  removeTest(index: number): void {
    const removed = this.selectedTests[index];
    this.selectedTests.splice(index, 1);
    this.showToast(`Removed: ${removed.name}`);
    this.generateBarcode();
  }

  openSelectTests(): void {
    this.showTestModal = true;
    this.showPackageModal = false;
  }

  openSelectPackage(): void {
    this.showPackageModal = true;
    this.showTestModal = false;
  }

  closeModals(): void {
    this.showTestModal = false;
    this.showPackageModal = false;
  }

  addTest(test: Test): void {
    const alreadyAdded = this.selectedTests.some((t) => t.code === test.code);
    if (alreadyAdded) {
      this.showToast(`${test.name} is already in the list.`, 'error');
      return;
    }
    this.selectedTests.push({ ...test });
    this.showToast(`Added: ${test.name}`);
    this.generateBarcode();
  }

  addPackage(pkg: Package): void {
    let addedCount = 0;
    for (const test of pkg.testItems) {
      if (!this.selectedTests.some((t) => t.code === test.code)) {
        this.selectedTests.push({ ...test });
        addedCount++;
      }
    }
    if (addedCount > 0) {
      this.showToast(`Package "${pkg.name}" added (${addedCount} tests).`);
      this.generateBarcode();
    } else {
      this.showToast('All tests in this package are already added.', 'error');
    }
    this.closeModals();
  }

  toggleSummary(): void {
    this.summaryCollapsed = !this.summaryCollapsed;
  }

  clearForm(): void {
    this.patient = {
      name: '',
      uhid: '',
      opNumber: '',
      age: null,
      gender: '',
      mobile: '',
      visitType: 'OP',
      department: 'Diagnostics',
      doctor: '',
    };
    this.order = {
      dateTime: this.getTodayDateTimeLocal(),
      priority: 'Routine',
      sampleType: 'Blood',
      fasting: 'No',
      clinicalNotes: '',
      diagnosis: '',
      specialInstructions: '',
    };
    this.selectedTests = [];
    this.discount = 0;
    this.billing = { status: 'Paid', paymentMode: 'Cash', paymentDate: '' };
    this.barcode = { accessionNo: '', number: '' };
    this.clearBarcodeCanvas();
    this.showToast('Form cleared.');
  }

  saveRegistration(): void {
    if (!this.patient.name.trim()) {
      this.showToast('Patient name is required.', 'error');
      return;
    }
    if (this.selectedTests.length === 0) {
      this.showToast('Please select at least one test.', 'error');
      return;
    }

    // Auto-generate accession & barcode numbers on save
    this.barcode.accessionNo = 'BN0' + Math.floor(10000000 + Math.random() * 90000000);
    this.barcode.number = Math.floor(100000000 + Math.random() * 900000000).toString();

    const now = new Date();
    this.billing.paymentDate = now.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    this.generateBarcode();
    this.showToast(`Registration saved for ${this.patient.name}!`);

    console.log('Saved Registration:', {
      patient: this.patient,
      order: this.order,
      tests: this.selectedTests,
      billing: this.billing,
      barcode: this.barcode,
      summary: {
        totalTests: this.selectedTests.length,
        totalAmount: this.totalAmount,
        discount: this.discount,
        tax: this.tax,
        netAmount: this.netAmount,
      },
    });
  }

  printPage(): void {
    window.print();
  }

  // ── Barcode Generation (Code128-style using Canvas) ──────────────────────────

  generateBarcode(): void {
    const barcodeNumber = this.barcode.number || '000000000';
    setTimeout(() => {
      const canvas = this.barcodeCanvasRef?.nativeElement;
      if (!canvas) return;
      this.drawBarcode(canvas, barcodeNumber);
    }, 50);
  }

  private clearBarcodeCanvas(): void {
    setTimeout(() => {
      const canvas = this.barcodeCanvasRef?.nativeElement;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }, 50);
  }

  private drawBarcode(canvas: HTMLCanvasElement, value: string): void {
    const barWidth = 2;
    const barHeight = 60;
    const padding = 10;
    const fontSize = 12;
    const textHeight = 18;

    // Encode each character into alternating bar/space widths (simplified Code39-style)
    const encoded = this.encodeCode39(value);
    const totalBars = encoded.length;
    const canvasWidth = totalBars * barWidth + padding * 2;
    const canvasHeight = barHeight + textHeight + padding * 2;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw bars
    encoded.forEach((isBar, i) => {
      if (isBar) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(padding + i * barWidth, padding, barWidth, barHeight);
      }
    });

    // Draw label text
    ctx.fillStyle = '#000000';
    ctx.font = `${fontSize}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(value, canvasWidth / 2, barHeight + padding + textHeight - 2);
  }

  /**
   * Simplified barcode encoding: converts each character to binary bits,
   * then maps them to bar/space pattern (1 = bar, 0 = space).
   * This is a visual approximation, not a certified barcode format.
   */
  private encodeCode39(value: string): boolean[] {
    // Start bar
    const bars: boolean[] = [true, false, true, false, true, false, false, true, false];

    for (const char of value) {
      const code = char.charCodeAt(0);
      // Use 8-bit binary representation for each character
      for (let bit = 7; bit >= 0; bit--) {
        const isOne = (code >> bit) & 1;
        // Wide bar if bit is 1, narrow bar if bit is 0
        bars.push(true);  // bar
        if (isOne) bars.push(true); // wide
        bars.push(false); // space
      }
      // Inter-character gap
      bars.push(false, false);
    }

    // Stop bar
    bars.push(true, false, true, false, true, false, false, true, false);
    return bars;
  }
}


