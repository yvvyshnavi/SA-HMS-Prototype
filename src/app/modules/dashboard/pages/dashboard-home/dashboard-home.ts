import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface KpiCard {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  iconColor: string;
  bgColor: string;
  chartPoints: string;
  chartFill: string;
  strokeColor: string;
  iconType: string;
}

interface StatCard {
  title: string;
  value: string;
  subtext: string;
  subtextClass: string;
  iconType: string;
  iconBg: string;
  iconStroke: string;
}

interface RiskPatient {
  initials: string;
  name: string;
  location: string;
  risk: 'High Risk' | 'Medium Risk';
  avatarBg: string;
  avatarText: string;
}

interface DrugAlert {
  drugs: string;
  risk: 'High Risk' | 'Medium Risk';
  description: string;
}

interface Bed {
  number: string;
  status: 'available' | 'occupied' | 'cleaning' | 'isolation' | 'reserved';
}

interface CriticalAlert {
  title: string;
  description: string;
  time: string;
  severity: 'red' | 'orange' | 'crimson' | 'gray';
  iconType: string;
}

interface WorkflowColumn {
  title: string;
  count: number;
  headerClass: string;
  dotClass: string;
  patients: { name: string; ref: string; duration?: string }[];
}

interface QuickAction {
  label: string;
  iconType: string;
  iconBg: string;
  iconStroke: string;
  hoverClass: string;
}

interface ProgressRing {
  label: string;
  percent: number;
  stroke: string;
  dashoffset: number;
}

interface Department {
  rank: number;
  name: string;
  percent: number;
  barColor: string;
}

interface Activity {
  title: string;
  line1: string;
  line2: string;
  iconBg: string;
  iconStroke: string;
  iconType: string;
}

interface RevenueMetric {
  label: string;
  value: string;
  change: number;
}

// ─── Component ────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard-home.html',
  styleUrls: ['./dashboard-home.css'],
})
export class DashboardComponent implements OnInit, OnDestroy {

  // ── State ──────────────────────────────────────────────────────────────────
  selectedFloor = 'floor2';
  currentTime = new Date();
  private timer: any;

  // ── KPI Cards ──────────────────────────────────────────────────────────────
  kpiCards: KpiCard[] = [
    {
      id: 'total-patients',
      title: 'Total Patients',
      value: '12,847',
      change: 4.2,
      changeLabel: 'vs yesterday',
      iconColor: '#14b8a6',
      bgColor: '#f0fdfa',
      iconType: 'users',
      strokeColor: '#14b8a6',
      chartPoints: '0,38 20,30 40,34 60,20 80,24 100,14 120,18',
      chartFill: 'rgba(20,184,166,0.10)'
    },
    {
      id: 'opd-patients',
      title: 'OPD Patients',
      value: '12,847',
      change: 12.3,
      changeLabel: 'vs yesterday',
      iconColor: '#3b82f6',
      bgColor: '#eff6ff',
      iconType: 'clipboard',
      strokeColor: '#3b82f6',
      chartPoints: '0,34 20,28 40,32 60,18 80,22 100,10 120,14',
      chartFill: 'rgba(59,130,246,0.08)'
    },
    {
      id: 'ipd-patients',
      title: 'IPD Patients',
      value: '467',
      change: -2.1,
      changeLabel: 'vs yesterday',
      iconColor: '#8b5cf6',
      bgColor: '#faf5ff',
      iconType: 'home',
      strokeColor: '#c084fc',
      chartPoints: '0,14 20,20 40,16 60,28 80,22 100,32 120,28',
      chartFill: 'rgba(192,132,252,0.10)'
    },
    {
      id: 'icu-occupancy',
      title: 'ICU Occupancy',
      value: '12,847',
      change: 4.2,
      changeLabel: 'vs yesterday',
      iconColor: '#ef4444',
      bgColor: '#fff1f2',
      iconType: 'activity',
      strokeColor: '#f87171',
      chartPoints: '0,32 20,24 40,30 60,16 80,20 100,10 120,16',
      chartFill: 'rgba(248,113,113,0.10)'
    },
    {
      id: 'total-patients-2',
      title: 'Total Patients',
      value: '12,847',
      change: 16.7,
      changeLabel: 'vs yesterday',
      iconColor: '#ec4899',
      bgColor: '#fdf2f8',
      iconType: 'users2',
      strokeColor: '#f472b6',
      chartPoints: '0,36 20,28 40,32 60,18 80,26 100,12 120,16',
      chartFill: 'rgba(244,114,182,0.10)'
    },
    {
      id: 'revenue-today',
      title: 'Revenue Today',
      value: '$4.5L',
      change: 18.1,
      changeLabel: 'vs yesterday',
      iconColor: '#ca8a04',
      bgColor: '#fefce8',
      iconType: 'dollar',
      strokeColor: '#facc15',
      chartPoints: '0,38 20,30 40,36 60,20 80,28 100,14 120,20',
      chartFill: 'rgba(250,204,21,0.12)'
    }
  ];

  // ── Stat Cards ─────────────────────────────────────────────────────────────
  statCards: StatCard[] = [
    {
      title: 'Average Wait Time (OPD)',
      value: '18 mins',
      subtext: '↓ 3 mins improvement',
      subtextClass: 'text-emerald-600',
      iconType: 'clock',
      iconBg: '#eff6ff',
      iconStroke: '#3b82f6'
    },
    {
      title: 'Average Wait Time (OPD)',
      value: '23',
      subtext: '↑ 4.2% vs yesterday',
      subtextClass: 'text-emerald-600',
      iconType: 'clock2',
      iconBg: '#eef2ff',
      iconStroke: '#6366f1'
    },
    {
      title: 'Available Beds',
      value: '162 /600',
      subtext: '27% available',
      subtextClass: 'text-gray-400',
      iconType: 'bed',
      iconBg: '#f0fdf4',
      iconStroke: '#16a34a'
    },
    {
      title: 'Staff on Duty',
      value: '356',
      subtext: '92 Doctors | 245 Nurses',
      subtextClass: 'text-gray-400',
      iconType: 'usercheck',
      iconBg: '#f0fdfa',
      iconStroke: '#0d9488'
    },
    {
      title: 'Critical Alerts',
      value: '7',
      subtext: 'Requires immediate action',
      subtextClass: 'text-orange-500',
      iconType: 'alert',
      iconBg: '#fff7ed',
      iconStroke: '#f97316'
    },
    {
      title: 'Critical Alerts',
      value: '7',
      subtext: 'Requires immediate action',
      subtextClass: 'text-red-500',
      iconType: 'alert2',
      iconBg: '#fff1f2',
      iconStroke: '#ef4444'
    }
  ];

  // ── AI Insights ────────────────────────────────────────────────────────────
  riskPatients: RiskPatient[] = [
    { initials: 'SK', name: 'Sushma Kumar', location: 'ICU-05', risk: 'High Risk',   avatarBg: '#fee2e2', avatarText: '#dc2626' },
    { initials: 'RY', name: 'Rajesh Yadav', location: 'ICU-17', risk: 'Medium Risk', avatarBg: '#fef9c3', avatarText: '#ca8a04' },
    { initials: 'FB', name: 'Fatima Begum', location: 'ICU-32', risk: 'Medium Risk', avatarBg: '#ffedd5', avatarText: '#ea580c' },
    { initials: 'FB', name: 'Fatima Begum', location: 'ICU-32', risk: 'Medium Risk', avatarBg: '#dbeafe', avatarText: '#2563eb' }
  ];

  drugAlerts: DrugAlert[] = [
    { drugs: 'Aspirin + Clopidogrel', risk: 'High Risk',   description: 'Increases bleeding risk' },
    { drugs: 'Metformin + Contrast',  risk: 'Medium Risk', description: 'Risk of lactic acidosis' },
    { drugs: 'Warfarin + NSAIDs',     risk: 'Medium Risk', description: 'Increases bleeding risk' },
    { drugs: 'Warfarin + NSAIDs',     risk: 'Medium Risk', description: 'Increases bleeding risk' }
  ];

  // ── Beds ───────────────────────────────────────────────────────────────────
  beds: Bed[] = [
    { number: '201', status: 'available' },
    { number: '202', status: 'occupied' },
    { number: '203', status: 'available' },
    { number: '204', status: 'cleaning' },
    { number: '205', status: 'available' },
    { number: '206', status: 'available' },
    { number: '207', status: 'occupied' },
    { number: '208', status: 'cleaning' },
    { number: '209', status: 'available' },
    { number: '210', status: 'available' },
    { number: '211', status: 'isolation' },
    { number: '212', status: 'reserved' },
    { number: '213', status: 'available' },
    { number: '214', status: 'available' },
    { number: '215', status: 'isolation' },
    { number: '216', status: 'occupied' }
  ];

  // ── Critical Alerts ────────────────────────────────────────────────────────
  criticalAlerts: CriticalAlert[] = [
    { title: 'ICU Bed Shortage',      description: 'Only 3 beds available',   time: '2 min ago',  severity: 'red',     iconType: 'home' },
    { title: 'Ventilator Low Stock',  description: 'Only 5 ventilators left', time: '5 min ago',  severity: 'orange',  iconType: 'circle-alert' },
    { title: 'Blood Stock Critical',  description: 'O-Blood (2 units left)',   time: '10 min ago', severity: 'crimson', iconType: 'heart' },
    { title: 'Code Blue – ICU',       description: 'Patient ID: ICU_17',       time: '2 min ago',  severity: 'gray',    iconType: 'activity' }
  ];

  // ── Patient Flow ───────────────────────────────────────────────────────────
  workflowColumns: WorkflowColumn[] = [
    {
      title: 'Waiting', count: 26,
      headerClass: 'flow-header-waiting', dotClass: 'dot-waiting',
      patients: [
        { name: 'Sushma Kumar', ref: 'Token #1212', duration: '32 mins' },
        { name: 'Sunita Devi',  ref: 'Token #1022', duration: '28 mins' },
        { name: 'Mohd. Irfan',  ref: 'Token #1021', duration: '25 mins' }
      ]
    },
    {
      title: 'In Consultation', count: 14,
      headerClass: 'flow-header-consult', dotClass: 'dot-consult',
      patients: [
        { name: 'Priya Nair',  ref: 'Room 3', duration: '15 mins' },
        { name: 'Arun Mehta',  ref: 'Room 5', duration: '10 mins' },
        { name: 'Neha Singh',  ref: 'Room 7', duration: '8 mins' }
      ]
    },
    {
      title: 'Observation', count: 8,
      headerClass: 'flow-header-observation', dotClass: 'dot-observation',
      patients: [
        { name: 'Imran Khan',  ref: 'Bed 12',     duration: '45 mins' },
        { name: 'Sunita Devi', ref: 'Token #1022', duration: '28 mins' },
        { name: 'Mohd. Irfan', ref: 'Token #1021', duration: '25 mins' }
      ]
    },
    {
      title: 'Billing', count: 7,
      headerClass: 'flow-header-billing', dotClass: 'dot-billing',
      patients: [
        { name: 'Vivek Tiwari', ref: 'Bill #79234' },
        { name: 'Sunita Devi',  ref: 'Bill #6475', duration: '28 mins' },
        { name: 'Mohd. Irfan',  ref: 'Bill #8590' }
      ]
    },
    {
      title: 'Discharge Ready', count: 5,
      headerClass: 'flow-header-discharge', dotClass: 'dot-discharge',
      patients: [
        { name: 'Rajesh Kumar', ref: 'IPD-04' },
        { name: 'Meena Kumari', ref: 'IPD-08' },
        { name: 'Suresh Babu',  ref: 'IPD-15' }
      ]
    }
  ];

  // ── Quick Actions ──────────────────────────────────────────────────────────
  quickActions: QuickAction[] = [
    {
      label: 'New Patient',
      iconType: 'user-plus',
      iconBg: '#eff6ff',
      iconStroke: '#3b82f6',
      hoverClass: 'action-blue'
    },
    {
      label: 'Book Appointment',
      iconType: 'calendar',
      iconBg: '#f0fdf4',
      iconStroke: '#16a34a',
      hoverClass: 'action-green'
    },
    {
      label: 'Admit Patient',
      iconType: 'hospital',
      iconBg: '#faf5ff',
      iconStroke: '#7c3aed',
      hoverClass: 'action-purple'
    },
    {
      label: 'Lab Request',
      iconType: 'flask',
      iconBg: '#f0fdfa',
      iconStroke: '#0d9488',
      hoverClass: 'action-teal'
    },
    {
      label: 'New Prescription',
      iconType: 'file-text',
      iconBg: '#fff7ed',
      iconStroke: '#f97316',
      hoverClass: 'action-orange'
    },
    {
      label: 'Discharge',
      iconType: 'log-out',
      iconBg: '#fff1f2',
      iconStroke: '#ef4444',
      hoverClass: 'action-red'
    },
  
    /* NEW ACTIONS */
  
    {
      label: 'Emergency Alert',
      iconType: 'activity',
      iconBg: '#fef2f2',
      iconStroke: '#dc2626',
      hoverClass: 'action-red'
    },
    {
      label: 'Generate Report',
      iconType: 'clipboard',
      iconBg: '#eef2ff',
      iconStroke: '#4f46e5',
      hoverClass: 'action-purple'
    }
  ];

  // ── Progress Rings ─────────────────────────────────────────────────────────
  progressRings: ProgressRing[] = [
    { label: 'Bed Utilization',      percent: 92, stroke: '#14b8a6', dashoffset: 13.07 },
    { label: 'Patient Satisfaction', percent: 78, stroke: '#3b82f6', dashoffset: 35.94 },
    { label: 'Staff Efficiency',     percent: 96, stroke: '#22c55e', dashoffset: 6.53  },
    { label: 'OPD Flow',             percent: 84, stroke: '#f97316', dashoffset: 26.14 }
  ];

  // ── Departments ────────────────────────────────────────────────────────────
  departments: Department[] = [
    { rank: 1, name: 'Cardiology',   percent: 28, barColor: '#3b82f6' },
    { rank: 2, name: 'Orthopedics',  percent: 28, barColor: '#14b8a6' },
    { rank: 3, name: 'Neurology',    percent: 17, barColor: '#8b5cf6' },
    { rank: 4, name: 'Pediatrics',   percent: 15, barColor: '#f97316' }
  ];

  // ── Revenue Metrics ────────────────────────────────────────────────────────
  revenueMetrics: RevenueMetric[] = [
    { label: 'Total Revenue',     value: '$12.45 Cr', change: 4.2 },
    { label: 'Insurance Claims',  value: '$3.25 Cr',  change: 4.2 },
    { label: 'OPD Collections',   value: '$1.82 Cr',  change: 4.2 }
  ];

  // ── Activities ─────────────────────────────────────────────────────────────
  activities: Activity[] = [
    { title: 'Patient Rajesh Kumar', line1: 'admitted to ICU-04',          line2: '(by Dr. Priya Sharma)',    iconBg: '#dbeafe', iconStroke: '#3b82f6', iconType: 'user' },
    { title: 'Lab Report CBC-LFT',   line1: 'marked as Processing',         line2: '(by Lab System)',          iconBg: '#dcfce7', iconStroke: '#16a34a', iconType: 'check' },
    { title: 'Ambulance AMB-01',     line1: 'dispatched to Laxmi Nagar',    line2: '(by Emergency Desk)',      iconBg: '#fee2e2', iconStroke: '#ef4444', iconType: 'activity' },
    { title: 'Bill B_3456',          line1: 'raised for Rajesh Kumar',       line2: '(by Billing Department)', iconBg: '#ffedd5', iconStroke: '#f97316', iconType: 'dollar' }
  ];

  // ── Lifecycle ──────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.currentTime = new Date();
    }, 60000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  // ── Helpers ────────────────────────────────────────────────────────────────
  getBedClass(status: string): string {
    const map: Record<string, string> = {
      available: 'bed-available',
      occupied:  'bed-occupied',
      cleaning:  'bed-cleaning',
      isolation: 'bed-isolation',
      reserved:  'bed-reserved'
    };
    return map[status] ?? '';
  }

  getRiskBadgeClass(risk: string): string {
    return risk === 'High Risk' ? 'badge-high' : 'badge-med';
  }

  getAlertClass(severity: string): string {
    const map: Record<string, string> = {
      red:     'alert-red',
      orange:  'alert-orange',
      crimson: 'alert-crimson',
      gray:    'alert-gray'
    };
    return map[severity] ?? '';
  }

  getAlertTitleClass(severity: string): string {
    const map: Record<string, string> = {
      red:     'text-red-600',
      orange:  'text-orange-600',
      crimson: 'text-red-700',
      gray:    'text-gray-700'
    };
    return map[severity] ?? 'text-gray-700';
  }

  getAlertIconBg(severity: string): string {
    const map: Record<string, string> = {
      red:     'icon-bg-red',
      orange:  'icon-bg-orange',
      crimson: 'icon-bg-crimson',
      gray:    'icon-bg-gray'
    };
    return map[severity] ?? '';
  }

  getAlertIconStroke(severity: string): string {
    const map: Record<string, string> = {
      red:     '#ef4444',
      orange:  '#f97316',
      crimson: '#dc2626',
      gray:    '#6b7280'
    };
    return map[severity] ?? '#6b7280';
  }

  getChartFillPoints(chartPoints: string): string {
    const parts = chartPoints.trim().split(' ');
    const last = parts[parts.length - 1].split(',');
    return `${chartPoints} ${last[0]},44 0,44`;
  }

  trackById(_i: number, item: any): string {
    return item.id ?? item.title ?? String(_i);
  }

  trackByIndex(i: number): number {
    return i;
  }
}