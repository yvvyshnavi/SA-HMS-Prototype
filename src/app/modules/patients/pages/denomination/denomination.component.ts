import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Employee {
  id: string;
  name: string;
  mobile: string;
  email: string;
  designation: string;
}

interface DenominationRow {
  value: number;
  quantity: number;
  amount: number;
}

interface Attachment {
  documentType: string;
  fileName: string;
  uploadedBy: string;
  uploadedTime: string;
}

@Component({
  selector: 'app-denomination',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './denomination.component.html',
  styleUrls: []
})
export class DenominationComponent implements OnInit {
  // --- Drodown options ---
  hospitals: string[] = [
    'IPD/123456 - City Central Hospital',
    'IPD/987654 - Apollo Health Clinic',
    'IPD/112233 - Metro Care Hospital',
    'IPD/445566 - St. Jude Children Hospital'
  ];

  branches: string[] = [
    'Mnr/98767 - Main Branch (Downtown)',
    'Mnr/54321 - North Wing Clinic',
    'Mnr/11223 - East Gate Medical Center',
    'Mnr/99887 - West Plaza Suite'
  ];

  handoverIds: string[] = [
    'Tera Jeevana - HO-2026-001',
    'Tera Jeevana - HO-2026-002',
    'Tera Jeevana - HO-2026-003',
    'Tera Jeevana - HO-2026-004'
  ];

  receptionNumbers: string[] = [
    'IPD/123456 - Reception Desk A',
    'IPD/789012 - Reception Desk B',
    'IPD/345678 - Emergency Desk',
    'IPD/901234 - Outpatient Counter'
  ];

  shiftNames: string[] = [
    'Tera Jeevana - Morning Shift (06:00 AM - 02:00 PM)',
    'Tera Jeevana - Afternoon Shift (02:00 PM - 10:00 PM)',
    'Tera Jeevana - Night Shift (10:00 PM - 06:00 AM)'
  ];

  employees: Employee[] = [
    { id: 'EMP-123456', name: 'Priya Sharma', mobile: '9876543210', email: 'priya.sharma@hospital.com', designation: 'Senior Receptionist' },
    { id: 'EMP-98767', name: 'John Doe', mobile: '9123456789', email: 'john.doe@hospital.com', designation: 'Junior Clerk' },
    { id: 'EMP-123458', name: 'Sunny Mehta', mobile: '9988776655', email: 'sunny.mehta@hospital.com', designation: 'Billing Executive' },
    { id: 'EMP-1004', name: 'Vikram Verma', mobile: '9898989898', email: 'vikram.verma@hospital.com', designation: 'Shift Supervisor' },
    { id: 'EMP-1005', name: 'Amit Kapoor', mobile: '9797979797', email: 'amit.kapoor@hospital.com', designation: 'Handover Manager' }
  ];

  shiftTimes: string[] = [
    '06:00 AM - 02:00 PM',
    '02:00 PM - 10:00 PM',
    '10:00 PM - 06:00 AM'
  ];

  managers: string[] = ['Amit Kapoor', 'Sanjay Singhania', 'Rajesh Gupta'];
  supervisors: string[] = ['Vikram Verma', 'Nisha Patel', 'Karan Sharma'];

  // --- Form Bindings ---
  hospitalName: string = 'IPD/123456 - City Central Hospital';
  branch: string = 'Mnr/98767 - Main Branch (Downtown)';
  handoverId: string = 'Tera Jeevana - HO-2026-001';
  handoverDate: string = '2026-06-03';
  receptionNumber: string = 'IPD/123456 - Reception Desk A';
  handoverTime: string = '13:18';
  shiftName: string = 'Tera Jeevana - Morning Shift (06:00 AM - 02:00 PM)';

  // Outgoing Receptionist Details
  selectedOutgoingEmpId: string = 'EMP-123456';
  outgoingEmployeeId: string = 'EMP-123456';
  outgoingName: string = 'Priya Sharma';
  outgoingMobile: string = '9876543210';
  outgoingEmail: string = 'priya.sharma@hospital.com';
  outgoingDesignation: string = 'Senior Receptionist';
  outgoingShiftStartTime: string = '06:00 AM';
  outgoingShiftEndTime: string = '02:00 PM';

  // Incoming Receptionist Details
  selectedIncomingEmpId: string = 'EMP-98767';
  incomingEmployeeId: string = 'EMP-98767';
  incomingName: string = 'John Doe';
  incomingMobile: string = '9123456789';
  incomingEmail: string = 'john.doe@hospital.com';
  incomingDesignation: string = 'Junior Clerk';
  incomingShiftTime: string = '02:00 PM - 10:00 PM';

  // Financial Handover 4a. Cash Summary
  openingCash: number = 2000.00;
  cashCollection: number = 15750.00;
  cashRefunded: number = 1250.00;
  cashDeposit: number = 8000.00;
  closingCash: number = 8500.00;
  cashDifferenceAmount: number = 800.00;

  // 4b. Collection by payment Mode
  cashCollectionMode: number = 2000.00;
  upiCollection: number = 15750.00;
  cardCollection: number = 1250.00;
  insuranceCollection: number = 8000.00;
  corporatePayments: number = 9500.00;
  onlinePayments: number = 8500.00;
  totalCollectionAmount: number = 45750.00;

  // 4c. Refund / Other
  refundCashCollection: number = 2000.00;
  refundUpiCollection: number = 15750.00;
  refundCardCollection: number = 1250.00;
  totalRefundAmount: number = 19000.00;

  // Cash Denomination Details
  denominations: DenominationRow[] = [
    { value: 500, quantity: 10, amount: 5000 },
    { value: 200, quantity: 5, amount: 1000 },
    { value: 100, quantity: 10, amount: 1000 },
    { value: 50, quantity: 10, amount: 500 },
    { value: 20, quantity: 10, amount: 200 }
  ];
  totalCashAvailable: number = 7700;

  // Pending Tasks
  pendingRegistrations: number = 5;
  pendingAppoints: number = 8;
  pendingBillingIssues: number = 3;
  pendingRefunds: number = 2;
  pendingInsuranceVerifications: number = 4;
  pendingAdmissions: number = 1;
  pendingRemarks: string = 'Some insurance approvals are pending.';

  // Handover Notes / Remarks
  importantInstructions: string = 'Dr. Mehta has evening OPD, VIP patient coming at 8pm.';
  shiftNotes: string = 'System was slow between 4 PM to 5 PM.';
  specialCases: string = 'Patient ID 10039-Payment pending';
  generalNotes: string = 'All Good.';

  // Attachments
  attachments: Attachment[] = [
    { documentType: 'Cash Report', fileName: 'Cash Report/17 may.pdf', uploadedBy: 'Priya', uploadedTime: '12/05/2025 8:09AM' },
    { documentType: 'Shift Report', fileName: 'Shift Report/17 may.pdf', uploadedBy: 'Priya', uploadedTime: '12/05/2025 8:09AM' },
    { documentType: 'Support Doc', fileName: 'support Doc Report/17 may.pdf', uploadedBy: 'Priya', uploadedTime: '12/05/2025 8:09AM' }
  ];

  // Approval
  handoverManagerName: string = 'Amit Kapoor';
  supervisorName: string = 'Vikram Verma';
  approvalComments: string = 'Verified all details. Handover is complete.';
  managerSignature: string = 'Amit';
  supervisorSignature: string = 'Vikram';

  // Acknowledgement Date & Time
  outgoingAckDateTime: string = '2026-06-03T14:00';
  incomingAckDateTime: string = '2026-06-03T18:00';
  managerAckDateTime: string = '2026-06-03T21:00';

  // State Management
  toastMessage: string | null = null;
  toastType: 'success' | 'error' | 'info' = 'success';
  isSubmitted: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Perform initial calculations
    this.onOutgoingEmployeeChange();
    this.onIncomingEmployeeChange();
    this.calculateDenominations();
    this.calculateFinancials();
  }

  // --- Handlers ---
  onOutgoingEmployeeChange(): void {
    const emp = this.employees.find(e => e.id === this.selectedOutgoingEmpId);
    if (emp) {
      this.outgoingEmployeeId = emp.id;
      this.outgoingName = emp.name;
      this.outgoingMobile = emp.mobile;
      this.outgoingEmail = emp.email;
      this.outgoingDesignation = emp.designation;
    }
  }

  onIncomingEmployeeChange(): void {
    const emp = this.employees.find(e => e.id === this.selectedIncomingEmpId);
    if (emp) {
      this.incomingEmployeeId = emp.id;
      this.incomingName = emp.name;
      this.incomingMobile = emp.mobile;
      this.incomingEmail = emp.email;
      this.incomingDesignation = emp.designation;
    }
  }

  // Calculate Cash Denomination row amount and total
  calculateDenominations(): void {
    let total = 0;
    this.denominations.forEach(row => {
      row.amount = row.value * (row.quantity || 0);
      total += row.amount;
    });
    this.totalCashAvailable = total;
    this.calculateDifference();
  }

  // Calculate Closing Cash & Difference
  calculateFinancials(): void {
    // 4a. Closing Cash = Opening + Collection - Refunded - Deposit
    this.closingCash = Number(this.openingCash || 0) + Number(this.cashCollection || 0) - Number(this.cashRefunded || 0) - Number(this.cashDeposit || 0);
    
    // 4b. Total Collection
    this.totalCollectionAmount = Number(this.cashCollectionMode || 0) + 
                                 Number(this.upiCollection || 0) + 
                                 Number(this.cardCollection || 0) + 
                                 Number(this.insuranceCollection || 0) + 
                                 Number(this.corporatePayments || 0) + 
                                 Number(this.onlinePayments || 0);

    // 4c. Total Refund
    this.totalRefundAmount = Number(this.refundCashCollection || 0) + 
                             Number(this.refundUpiCollection || 0) + 
                             Number(this.refundCardCollection || 0);

    this.calculateDifference();
  }

  calculateDifference(): void {
    // Cash Difference = Total Cash Available (physical) - Closing Cash (system cash expected)
    // In mockup: Cash Difference is represented as positive, but let's make it physical - system:
    this.cashDifferenceAmount = this.totalCashAvailable - this.closingCash;
  }

  // --- Attachments ---
  triggerFileUpload(): void {
    // Simulate uploading a file
    const docTypes = ['Billing Report', 'Log Sheet', 'Receipt Copy', 'Audit Summary'];
    const randomType = docTypes[Math.floor(Math.random() * docTypes.length)];
    const randomNum = Math.floor(Math.random() * 100) + 1;
    const dateStr = new Date().toLocaleString();

    const newAttachment: Attachment = {
      documentType: randomType,
      fileName: `${randomType.replace(' ', '_')}_v${randomNum}.pdf`,
      uploadedBy: this.outgoingName || 'System',
      uploadedTime: dateStr
    };

    this.attachments.push(newAttachment);
    this.showToast('Document uploaded successfully!', 'success');
  }

  deleteAttachment(index: number): void {
    this.attachments.splice(index, 1);
    this.showToast('Document removed.', 'info');
  }

  viewAttachment(fileName: string): void {
    this.showToast(`Opening document: ${fileName}`, 'info');
  }

  // --- Actions ---
  onBack(): void {
    this.router.navigate(['/patients/all']);
  }

  onSaveDraft(): void {
    this.showToast('Draft saved successfully! All inputs stored.', 'success');
  }

  onSubmitHandover(): void {
    this.showToast('Handover details submitted. Pending final supervisor approval.', 'info');
  }

  onCompleteHandover(): void {
    this.isSubmitted = true;
    this.showToast('Handover completed and finalized! Form inputs locked.', 'success');
  }

  // Helper Toast
  private showToast(msg: string, type: 'success' | 'error' | 'info' = 'success'): void {
    this.toastMessage = msg;
    this.toastType = type;
    setTimeout(() => {
      if (this.toastMessage === msg) {
        this.toastMessage = null;
      }
    }, 4000);
  }
}
