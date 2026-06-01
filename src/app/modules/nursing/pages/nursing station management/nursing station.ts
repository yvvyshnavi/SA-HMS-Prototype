import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Bed {
  ward: string;
  bed: string;
  patient?: string;
  ip?: string;
  status: 'Critical' | 'Observation' | 'Stable' | 'Available';
}

interface Patient {
  bedNo: string;
  name: string;
  uhid: string;
  age: string;
  doctor: string;
  bp: string;
  temp: string;
  hr: string;
  spo2: string;
  ventilator: 'On' | 'Off';
  monitor: 'Critical' | 'Observation' | 'Stable';
  diagnosis: string;
  alerts: number;
}

@Component({
  selector: 'app-nursing-station-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nursing station.html',
  styleUrl: './nursing station.css',
  
})
export class NursingStationManagementComponent {
  currentWard = 'ICU - 01';
  search = '';
  activeTab = 'Vitals';

  isModalOpen = false;
  activeAction = '';

  vitalForm = { label: '', value: '', unit: '', color: 'text-green-600' };
  medForm = { name: '', dose: '', time: '', status: 'Due Now' };
  noteForm = { time: '', nurse: 'Priya Sharma (Staff Nurse)', text: '' };
  orderForm = { doctor: 'Dr. Amit Patel', instruction: '', priority: 'Routine' };
  emergencyForm = { bedNo: 'Bed A101', reason: '', codeType: 'Code Blue' };
  transferForm = { targetWard: 'ICU - 02', reason: '' };
  dischargeForm = { summary: '', fitForDischarge: true };
  
  // Handover form property added
  handoverForm = { 
    notes: '', 
    inCharge: 'Nurse Sarah', 
    time: '03:00 PM' 
  };
  
  bedCreationForm: { bedNo: string; status: 'Critical' | 'Observation' | 'Stable' | 'Available' } = {
    bedNo: '',
    status: 'Available'
  };

  tabs = [
    'Vitals', 'Medications', 'Doctor Orders', 'Nursing Notes',
    'Intake & Output', 'Procedures', 'Transfers', 'Infection Control', 'Reports'
  ];

  legends = [
    { label: 'Occupied (10)', color: 'bg-[#0d2b52]' },
    { label: 'Available (4)', color: 'bg-green-600' },
    { label: 'Dirty / Out (1)', color: 'bg-gray-400' },
    { label: 'Critical (3)', color: 'bg-red-600' },
  ];

  beds: Bed[] = [
    { ward: 'ICU-01', bed: 'Bed A101', patient: 'Rahul Sharma', ip: 'IP12345', status: 'Critical' },
    { ward: 'ICU-01', bed: 'Bed A1012', patient: 'Priya Nair', ip: 'IP12346', status: 'Observation' },
    { ward: 'ICU-01', bed: 'Bed A1012', patient: 'Amit Verma', ip: 'IP12347', status: 'Stable' },
    { ward: 'ICU-01', bed: 'Bed A1014', patient: 'Neha Kapoor', ip: 'IP12348', status: 'Critical' },
    { ward: 'ICU-01', bed: 'Bed A1012', patient: 'Vikram Singh', ip: 'IP12349', status: 'Observation' },
    { ward: 'ICU-01', bed: 'Bed A1012', status: 'Available' }
    
  ];

  medicationDue = [
    { bed: 'Bed A1012', patient: 'Rahul Sharma', note: 'SpO2 Low (88%)', time: '10:20 AM' },
    { bed: 'Bed A1014', patient: 'Neha Kapoor', note: 'High Temperature (101.2 F)', time: '10:18 AM' }
  ];

  patients: Patient[] = Array.from({ length: 8 }).map((_, i) => ({
    bedNo: i === 1 ? 'A102' : i === 2 ? 'A103' : i === 3 ? 'A104' : 'A101',
    name: i === 1 ? 'Priya Nair' : 'Rahul Sharma',
    uhid: `UHID12345 / IP1234${i + 5}`,
    age: i === 1 ? '28 Y /F' : '32 Y /M',
    doctor: 'Dr. Amit Patel',
    bp: '120/80',
    temp: '98.6 F',
    hr: '102 bpm',
    spo2: '88%',
    ventilator: 'On',
    monitor: i === 1 ? 'Observation' : i === 2 ? 'Stable' : 'Critical',
    diagnosis: 'Acute Resp. Failure',
    alerts: i === 1 ? 1 : i === 2 ? 0 : 2
  }));

  summary = [
    { title: 'Total Beds', value: '15', bg: 'bg-[#eef2ff]' },
    { title: 'Occupied', value: '10 (67%)', bg: 'bg-[#e0f2fe]' },
    { title: 'Available', value: '4 (27%)', bg: 'bg-[#dcfce7]' },
    { title: 'Critical Patients', value: '3', bg: 'bg-[#fee2e2]' },
    { title: 'Today Admissions', value: '10', bg: 'bg-[#e0f2fe]' },
    { title: 'Today Discharges', value: '10', bg: 'bg-[#e0f2fe]' },
    { title: 'Procedures Today', value: '15', bg: 'bg-[#f1f5f9]' },
    { title: 'Occupied', value: '10', bg: 'bg-[#e0f2fe]' },
    { title: 'Today Admissions', value: '10', bg: 'bg-[#e0f2fe]' },
    { title: 'Available', value: '4 (27%)', bg: 'bg-[#dcfce7]' },
     { title: 'Occupied', value: '10 (67%)', bg: 'bg-[#e0f2fe]' },
  ];

  vitals = [
    { label: 'TEMPERATURE', value: '98.6', unit: 'F', color: 'text-green-600', stroke: '#16a34a', points: '0,40 20,35 40,42 60,20 80,38 100,25 120,30' },
    { label: 'PULSE RATE', value: '102', unit: 'bpm', color: 'text-red-500', stroke: '#ef4444', points: '0,30 20,45 40,15 60,50 80,20 100,35 120,25' },
    { label: 'BLOOD PRESSURE', value: '120/80', unit: 'mmHg', color: 'text-blue-600', stroke: '#2563eb', points: '0,25 20,28 40,22 60,35 80,18 100,22 120,20' },
    { label: 'SPO2', value: '88', unit: '%', color: 'text-red-500', stroke: '#ef4444', points: '0,20 20,22 40,45 60,50 80,48 100,52 120,55' },
    { label: 'RESPIRATORY RATE', value: '22', unit: '/min', color: 'text-green-600', stroke: '#16a34a', points: '0,45 20,40 40,42 60,25 80,30 100,22 120,28' },
    { label: 'BLOOD SUGAR', value: '146', unit: 'mg/dL', color: 'text-yellow-600', stroke: '#ca8a04', points: '0,35 20,25 40,30 60,45 80,20 100,15 120,22' },
    { label: 'BMI', value: '24.5', unit: '', color: 'text-green-600', stroke: '#16a34a', points: '0,30 20,30 40,28 60,29 80,28 100,28 120,27' },
    { label: 'PAIN SCORE', value: '4', unit: '/10', color: 'text-purple-600', stroke: '#9333ea', points: '0,45 20,40 40,35 60,30 80,25 100,35 120,40' }
  ];

  medications = [
    { name: 'Paracetamol', dose: '650 mg', time: '10:30 AM', status: 'Due Now' },
    { name: 'Pantoprazole', dose: '40 mg', time: '11:00 AM', status: 'Upcoming' },
    { name: 'Ceftriaxone', dose: '1 g', time: '12:00 AM', status: 'Upcoming' },
    { name: 'Metronidazole', dose: '500 mg', time: '01:30 AM', status: 'Upcoming' },
    { name: 'Pantoprazole', dose: '40 mg', time: '06:30 AM', status: 'Upcoming' },
  ];

  nursingNotes = [
    { time: '10:50 AM', nurse: 'Priya Sharma (Staff Nurse)', text: 'Patient complaining of mild breathlessness. SpO2 observed 88%. Inform Doctor.' },
    { time: '08:00 AM', nurse: 'Neha Verma (Staff Nurse)', text: 'Night stable report. Medication administered.' },
    { time: '06:30 AM', nurse: 'Anjali Singh (Staff Nurse)', text: 'Night shift report. Patient had disturbed sleep due to cough.' }
  ];

  doctorOrders = [
    { doctor: 'Dr. Amit Patel', instruction: 'Check vitals every 2 hours and maintain SpO2 monitoring logs.', priority: 'STAT / Urgent' },
    { doctor: 'Dr. Amit Patel', instruction: 'Give Pantoprazole 40mg before meals.', priority: 'Routine' }
  ];

  actions = [
    'Add Vitals', 'Administer Medication', 'Add Nursing Note',
    'Create Doctor Order', 'Raise Emergency', 'Transfer Patient', 'Discharge Preparation'
  ];

  get filteredPatients(): Patient[] {
    if (!this.search || !this.search.trim()) {
      return this.patients;
    }
    const query = this.search.toLowerCase().trim();
    return this.patients.filter(p => 
      (p.name && p.name.toLowerCase().includes(query)) ||
      (p.uhid && p.uhid.toLowerCase().includes(query)) ||
      (p.bedNo && p.bedNo.toLowerCase().includes(query))
    );
  }

  setViewTab(tabName: string) {
    this.activeTab = tabName;
    setTimeout(() => {
      const tabElement = document.getElementById('tabs-navigation-panel');
      if (tabElement) {
        tabElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }

  openModal(actionType: string) {
    this.activeAction = actionType;
    this.isModalOpen = true;
    
    if (actionType === 'Add Bed') {
      const computedNo = 1011 + this.beds.length;
      this.bedCreationForm = { bedNo: `A${computedNo}`, status: 'Available' };
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.activeAction = '';
  }

  // Handover submission method
  submitHandover() {
    if (!this.handoverForm.notes.trim()) {
      alert('Please enter some handover notes before submitting.');
      return;
    }
    alert(`Handover submitted successfully to ${this.handoverForm.inCharge} at ${this.handoverForm.time}.\n\nNotes: ${this.handoverForm.notes}`);
    this.handoverForm.notes = '';
  }

  submitData() {
    const currentTimeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (this.activeAction === 'Add Bed') {
      this.beds.push({
        ward: 'ICU-01',
        bed: `Bed ${this.bedCreationForm.bedNo || 'A999'}`,
        status: this.bedCreationForm.status
      });
    }
    else if (this.activeAction === 'Add Vitals') {
      const colors: Record<string, string> = { 'SPO2': 'text-red-500', 'PULSE RATE': 'text-red-500', 'BLOOD SUGAR': 'text-yellow-600' };
      const strokes: Record<string, string> = { 'SPO2': '#ef4444', 'PULSE RATE': '#ef4444', 'BLOOD SUGAR': '#ca8a04' };
      
      const key = (this.vitalForm.label || '').toUpperCase();
      
      this.vitals.unshift({
        label: this.vitalForm.label.toUpperCase() || 'NEW PARAMETER',
        value: this.vitalForm.value || '0',
        unit: this.vitalForm.unit,
        color: colors[key] || 'text-green-600',
        stroke: strokes[key] || '#16a34a',
        points: '0,40 30,20 60,45 90,15 120,30'
      });
      this.vitalForm = { label: '', value: '', unit: '', color: 'text-green-600' };
      this.setViewTab('Vitals');
    } 
    else if (this.activeAction === 'Administer Medication') {
      this.medications.unshift({
        name: this.medForm.name || 'New Registered Drug',
        dose: this.medForm.dose || 'N/A',
        time: this.medForm.time || currentTimeString,
        status: this.medForm.status
      });
      this.medForm = { name: '', dose: '', time: '', status: 'Due Now' };
      this.setViewTab('Medications');
    } 
    else if (this.activeAction === 'Add Nursing Note') {
      this.nursingNotes.unshift({
        time: currentTimeString,
        nurse: this.noteForm.nurse,
        text: this.noteForm.text || 'Observation check performed.'
      });
      this.noteForm.text = '';
      this.setViewTab('Nursing Notes');
    } 
    else if (this.activeAction === 'Create Doctor Order') {
      this.doctorOrders.unshift({
        doctor: this.orderForm.doctor,
        instruction: this.orderForm.instruction || 'No special directives.',
        priority: this.orderForm.priority
      });
      this.orderForm.instruction = '';
      this.setViewTab('Doctor Orders');
    } 
    else if (this.activeAction === 'Raise Emergency') {
      alert(`⚠️ EMERGENCY ALARM: ${this.emergencyForm.codeType} raised for ${this.emergencyForm.bedNo}. Reason: ${this.emergencyForm.reason}`);
    } 
    else if (this.activeAction === 'Transfer Patient') {
      alert(`Relocation request cleared to: ${this.transferForm.targetWard}`);
    } 
    else if (this.activeAction === 'Discharge Preparation') {
      alert(`Discharge checklist generated. Checked ready status: ${this.dischargeForm.fitForDischarge}`);
    }

    this.closeModal();
  }

  bedStatusDot(status: string) {
    return { Critical: 'bg-red-500', Observation: 'bg-yellow-500', Stable: 'bg-blue-700', Available: 'bg-green-500' }[status] || 'bg-gray-400';
  }

  monitorClass(status: string) {
    return { Critical: 'bg-red-100 text-red-600 border border-red-200', Observation: 'bg-yellow-100 text-yellow-700 border border-yellow-200', Stable: 'bg-green-100 text-green-700 border border-green-200' }[status] || 'bg-gray-100 text-gray-700';
  }
}