import { Component, OnInit, HostListener, ViewEncapsulation, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare var lucide: any;

interface Patient {
  name: string;
  mrn: string;
  age: number;
  gender: string;
  avatarUrl: string;
}

interface Appointment {
  id: number;
  time: string;
  status: 'Visited' | 'Waiting' | 'UnVisited';
  patient: Patient;
  department: string;
  doctor: string;
}

interface DoctorSchedule {
  avatarUrl: string;
  name: string;
  specialty: string;
  scheduled: number;
  total: number;
  startTime: string;
  endTime: string;
}

interface StatCard {
  label: string;
  value: number;
  change: string;
  changeType: 'up' | 'down' | 'down-green';
  icon: string;
  iconColor: string;
  iconBg: string;
}

interface MetricCard {
  label: string;
  value: number | string;
  change: string;
  changeType: 'up' | 'down' | 'down-green';
  icon: string;
  iconColor: string;
  iconBg: string;
}

interface QuickAction {
  label: string;
  description: string;
  icon: string;
  iconColor: string;
  bgColor: string;
}

interface PatientStat {
  label: string;
  value: number;
  change: string;
  bgColor: string;
  color: string;
}

@Component({
  selector: 'app-appointments-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  encapsulation: ViewEncapsulation.None
})
export class AppointmentsDashboardComponent implements OnInit, AfterViewChecked {
  statCards: StatCard[] = [];
  metricCards: MetricCard[] = [];
  doctors: DoctorSchedule[] = [];
  quickActions: QuickAction[] = [];
  patientStats: PatientStat[] = [];

  showNotifications = false;
  showProfile = false;

  // Appointment List state
  activeTab: 'waiting' | 'visited' = 'waiting';
  searchQuery = '';
  currentPage = 1;
  pageSize = 9;

  allVisited: Appointment[] = [];
  allWaiting: Appointment[] = [];

  filteredAppointments: Appointment[] = [];
  pagedAppointments: Appointment[] = [];

  // Card specific active states
  openRescheduleId: number | null = null;
  openMoreId: number | null = null;
  newTime = '';

  // Update Modal state
  showUpdateModal = false;
  editingAppt: Appointment | null = null;
  editDept = '';
  editDoctor = '';
  editTime = '';

  get visitedCount() { return this.allVisited.length; }
  get waitingCount() { return this.allWaiting.length; }
  get totalPages() { return Math.ceil(this.filteredAppointments.length / this.pageSize); }
  get pages() { return Array.from({ length: this.totalPages }, (_, i) => i + 1); }

  constructor() {}

  @HostListener('window:resize')
  onResize() {
    this.updatePageSize();
  }

  updatePageSize() {
    this.pageSize = 9;
    this.currentPage = 1;
    this.updatePage();
  }

  ngOnInit() {
    this.metricCards  = this.getMetricCards();
    this.doctors      = this.getDoctorSchedules();
    this.quickActions = this.getQuickActions();
    this.patientStats = this.getPatientStats();

    this.allVisited = this.getVisitedAppointments();
    this.allWaiting = this.getWaitingAppointments();
    this.applyFilters();
    this.updateStats(this.allVisited, this.allWaiting);
    this.updatePageSize();
  }

  ngAfterViewChecked() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  updateStats(visited: any[], waiting: any[]) {
    const completed = visited.filter(a => a.status === 'Visited').length;
    const waitingCount = waiting.length;
    const inProgress = 3;
    const total = completed + waitingCount + inProgress;

    this.statCards = [
      { label: 'Total Today', value: total, change: '12% from yesterday', changeType: 'up', icon: 'file-text', iconColor: '#7C3AED', iconBg: '#EDE9FE' },
      { label: 'Completed', value: completed, change: '12% from yesterday', changeType: 'up', icon: 'check-circle', iconColor: '#059669', iconBg: '#D1FAE5' },
      { label: 'In Progress', value: inProgress, change: '12% from yesterday', changeType: 'up', icon: 'clock', iconColor: '#D97706', iconBg: '#FEF3C7' },
      { label: 'Waiting', value: waitingCount, change: '12% from yesterday', changeType: 'up', icon: 'hourglass', iconColor: '#2563EB', iconBg: '#EFF6FF' }
    ];
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    this.showProfile = false;
  }

  toggleProfile() {
    this.showProfile = !this.showProfile;
    this.showNotifications = false;
  }

  logout() {
    alert('Logged out successfully!');
    this.showProfile = false;
  }

  // Appointment List actions
  switchTab(tab: 'waiting' | 'visited') {
    this.activeTab = tab;
    this.currentPage = 1;
    this.searchQuery = '';
    this.applyFilters();
  }

  onSearch() {
    this.currentPage = 1;
    this.applyFilters();
  }

  applyFilters() {
    const source = this.activeTab === 'visited' ? this.allVisited : this.allWaiting;
    const q = this.searchQuery.toLowerCase().trim();
    this.filteredAppointments = q
      ? source.filter(a =>
          a.patient.name.toLowerCase().includes(q) ||
          a.patient.mrn.includes(q) ||
          a.doctor.toLowerCase().includes(q) ||
          a.department.toLowerCase().includes(q)
        )
      : source;
    this.updatePage();
  }

  updatePage() {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedAppointments = this.filteredAppointments.slice(start, start + this.pageSize);
  }

  private getMetricCards(): MetricCard[] {
    return [
      { label: 'Average Wait Time', value: '24 min', change: '6min from yesterday', changeType: 'down-green', icon: 'clock', iconColor: '#059669', iconBg: '#D1FAE5' },
      { label: 'No. Show Rate', value: '3.2%', change: '0.8% from yesterday', changeType: 'down', icon: 'user-x', iconColor: '#DC2626', iconBg: '#FEE2E2' },
      { label: "Today's Revenue", value: '$2,45,600', change: '0.8% from yesterday', changeType: 'up', icon: 'dollar-sign', iconColor: '#7C3AED', iconBg: '#EDE9FE' },
      { label: 'Patient Satisfaction', value: '4.6/5', change: '0.3 from yesterday', changeType: 'up', icon: 'star', iconColor: '#7C3AED', iconBg: '#EDE9FE' }
    ];
  }

  private getDoctorSchedules(): DoctorSchedule[] {
    return [
      { avatarUrl: 'https://randomuser.me/api/portraits/women/65.jpg', name: 'Dr. Priya Sharma', specialty: 'Cardiology', scheduled: 8, total: 12, startTime: '9:00 AM', endTime: '5:00 PM' },
      { avatarUrl: 'https://randomuser.me/api/portraits/women/45.jpg', name: 'Dr. Meera Singh', specialty: 'General Surgery', scheduled: 4, total: 12, startTime: '9:00 AM', endTime: '5:00 PM' },
      { avatarUrl: 'https://randomuser.me/api/portraits/men/31.jpg', name: 'Dr. Arun Mehta', specialty: 'Neurology', scheduled: 7, total: 12, startTime: '9:00 AM', endTime: '5:00 PM' },
      { avatarUrl: 'https://randomuser.me/api/portraits/men/42.jpg', name: 'Dr. Vikram Singh', specialty: 'Orthopedics', scheduled: 5, total: 8, startTime: '9:00 AM', endTime: '5:00 PM' }
    ];
  }

  private getQuickActions(): QuickAction[] {
    return [
      { label: 'Walk-in Patient', description: 'Add new walk-in patient', icon: 'user', iconColor: '#10B981', bgColor: '#ECFDF5' },
      { label: 'Walk-in Patient', description: 'Add new walk-in patient', icon: 'plus-square', iconColor: '#EF4444', bgColor: '#FEF2F2' },
      { label: 'Appointment List', description: 'View all appointments', icon: 'list', iconColor: '#3B82F6', bgColor: '#EFF6FF' },
      { label: 'Reports', description: 'View all appointments', icon: 'bar-chart', iconColor: '#8B5CF6', bgColor: '#F5F3FF' }
    ];
  }

  private getPatientStats(): PatientStat[] {
    return [
      { label: 'New Registrations', value: 24, change: '+8%', bgColor: '#ECFDF5', color: '#065F46' },
      { label: 'Waiting Time Avg', value: 18, change: '-4%', bgColor: '#EFF6FF', color: '#1D4ED8' },
      { label: 'Check-ins Completed', value: 42, change: '+5%', bgColor: '#FEF3C7', color: '#92400E' }
    ];
  }

  private getVisitedAppointments(): Appointment[] {
    const names = ['Meena Kumari', 'Ravi Shankar', 'Suresh Babu', 'Fatima Begum', 'Deepak Gupta', 'Ramesh Yadav'];
    const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Cardiology', 'Cardiology', 'Cardiology'];
    const doctors = ['Dr. Priya Sharma', 'Dr. Arun Mehta', 'Dr. Vikram Singh', 'Dr. Priya Sharma', 'Dr. Priya Sharma', 'Dr. Priya Sharma'];
    const times = ['09:00 AM', '09:30 AM', '09:00 AM', '09:00 AM', '09:00 AM', '09:00 AM', '10:00 AM', '10:30 AM', '11:00 AM'];
    const avatars = [
      'https://randomuser.me/api/portraits/women/35.jpg',
      'https://randomuser.me/api/portraits/men/42.jpg',
      'https://randomuser.me/api/portraits/men/31.jpg',
      'https://randomuser.me/api/portraits/women/28.jpg',
      'https://randomuser.me/api/portraits/men/15.jpg',
      'https://randomuser.me/api/portraits/men/22.jpg'
    ];

    const list: Appointment[] = [];
    for (let i = 0; i < 18; i++) {
      const idx = i % names.length;
      list.push({
        id: 200 + i,
        time: times[i % times.length],
        status: i < 3 ? 'UnVisited' : 'Visited',
        department: departments[idx],
        doctor: doctors[idx],
        patient: {
          name: names[idx],
          mrn: '12345',
          age: 32,
          gender: idx === 1 || idx === 4 || idx === 5 || idx === 2 ? 'Male' : 'Female',
          avatarUrl: avatars[idx]
        }
      });
    }
    return list;
  }

  private getWaitingAppointments(): Appointment[] {
    const names = ['Meena Kumari', 'Ravi Shankar', 'Suresh Babu', 'Fatima Begum', 'Deepak Gupta', 'Ramesh Yadav'];
    const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Cardiology', 'Cardiology', 'Cardiology'];
    const doctors = ['Dr. Priya Sharma', 'Dr. Arun Mehta', 'Dr. Vikram Singh', 'Dr. Priya Sharma', 'Dr. Priya Sharma', 'Dr. Priya Sharma'];
    const times = ['09:00 AM', '09:30 AM', '09:00 AM', '09:00 AM', '09:00 AM', '09:00 AM', '10:00 AM', '10:30 AM', '11:00 AM'];
    const avatars = [
      'https://randomuser.me/api/portraits/women/35.jpg',
      'https://randomuser.me/api/portraits/men/42.jpg',
      'https://randomuser.me/api/portraits/men/31.jpg',
      'https://randomuser.me/api/portraits/women/28.jpg',
      'https://randomuser.me/api/portraits/men/15.jpg',
      'https://randomuser.me/api/portraits/men/22.jpg'
    ];

    const list: Appointment[] = [];
    for (let i = 0; i < 21; i++) {
      const idx = i % names.length;
      list.push({
        id: 100 + i,
        time: times[i % times.length],
        status: 'Waiting',
        department: departments[idx],
        doctor: doctors[idx],
        patient: {
          name: names[idx],
          mrn: '12345',
          age: 32,
          gender: idx === 1 || idx === 4 || idx === 5 || idx === 2 ? 'Male' : 'Female',
          avatarUrl: avatars[idx]
        }
      });
    }
    return list;
  }

  private addWalkInPatient(): void {
    const walkIn: Appointment = {
      id: Date.now(),
      time: 'Now',
      status: 'Waiting',
      department: 'Emergency',
      doctor: 'Dr. Oncall',
      patient: { name: 'Walk-in Patient', mrn: `MRN-${Math.floor(Math.random() * 9999)}`, age: 0, gender: 'N/A', avatarUrl: 'https://ui-avatars.com/api/?name=Walk-in' }
    };
    this.allWaiting.unshift(walkIn);
    this.applyFilters();
    this.updateStats(this.allVisited, this.allWaiting);
  }

  private checkInAppointment(appt: Appointment): void {
    const index = this.allWaiting.findIndex(item => item.id === appt.id);
    if (index > -1) {
      const updatedAppointment: Appointment = { ...this.allWaiting[index], status: 'Visited' };
      this.allWaiting.splice(index, 1);
      this.allVisited.unshift(updatedAppointment);
    } else {
      appt.status = 'Visited';
      if (!this.allVisited.some(item => item.id === appt.id)) {
        this.allVisited.unshift(appt);
      }
    }

    this.applyFilters();
    this.updateStats(this.allVisited, this.allWaiting);
  }

  private removeAppointment(appt: Appointment): void {
    this.allWaiting = this.allWaiting.filter(item => item.id !== appt.id);
    this.allVisited = this.allVisited.filter(item => item.id !== appt.id);
    this.applyFilters();
    this.updateStats(this.allVisited, this.allWaiting);
  }

  goToPage(p: number) {
    this.currentPage = p;
    this.updatePage();
  }

  // Card specific actions
  getStatusClass(appt: Appointment): string {
    if (appt.status === 'Visited') return 'visited';
    if (appt.status === 'Waiting') return 'waiting';
    return 'unvisited';
  }

  onCheckIn(appt: Appointment) {
    if (appt.status !== 'Visited') {
      this.checkInAppointment(appt);
    } else {
      appt.status = 'UnVisited';
      this.applyFilters();
      this.updateStats(this.allVisited, this.allWaiting);
    }
  }

  onReschedule(appt: Appointment) {
    if (this.openRescheduleId === appt.id) {
      this.openRescheduleId = null;
    } else {
      this.openRescheduleId = appt.id;
      this.openMoreId = null;
      // Pre-fill with current time if possible, else leave blank
      const timeMatch = appt.time.match(/(\d+):(\d+)\s+(AM|PM)/i);
      if (timeMatch) {
        let [_, h, m, ampm] = timeMatch;
        let hh = parseInt(h);
        if (ampm.toUpperCase() === 'PM' && hh < 12) hh += 12;
        if (ampm.toUpperCase() === 'AM' && hh === 12) hh = 0;
        this.newTime = `${hh.toString().padStart(2, '0')}:${m}`;
      } else {
        this.newTime = '';
      }
    }
  }

  confirmReschedule(appt: Appointment) {
    if (this.newTime) {
      // Format 24h to 12h AM/PM
      let [h, m] = this.newTime.split(':');
      let hh = parseInt(h);
      let ampm = hh >= 12 ? 'PM' : 'AM';
      hh = hh % 12;
      hh = hh ? hh : 12; // the hour '0' should be '12'
      appt.time = `${hh}:${m} ${ampm}`;
      
      alert(`Appointment successfully rescheduled to ${appt.time} for ${appt.patient.name}`);
      this.openRescheduleId = null;
    }
  }

  onMore(appt: Appointment) {
    if (this.openMoreId === appt.id) {
      this.openMoreId = null;
    } else {
      this.openMoreId = appt.id;
      this.openRescheduleId = null;
    }
  }

  getDoctorLocation(doctorName: string): string {
    const locations: { [key: string]: string } = {
      'Dr. Priya Sharma': 'Cardiology Clinic, Room 102',
      'Dr. Arun Mehta': 'Neurology Wing, Room 204',
      'Dr. Vikram Singh': 'Orthopedics Suite, Room 305',
      'Dr. Ryan Patel': 'General Medicine, Room 108',
      'Dr. Meera Singh': 'General Surgery, Room 212',
      'Dr. Hassan Ali': 'Pediatrics Ward, Room 115',
      'Dr. Oncall': 'Emergency Room 01'
    };
    return locations[doctorName] || 'General Clinic, Room 100';
  }

  getDoctorAvatar(doctorName: string): string {
    const avatars: { [key: string]: string } = {
      'Dr. Priya Sharma': 'https://randomuser.me/api/portraits/women/65.jpg',
      'Dr. Arun Mehta': 'https://randomuser.me/api/portraits/men/31.jpg',
      'Dr. Vikram Singh': 'https://randomuser.me/api/portraits/men/42.jpg',
      'Dr. Ryan Patel': 'https://randomuser.me/api/portraits/men/15.jpg',
      'Dr. Meera Singh': 'https://randomuser.me/api/portraits/women/45.jpg',
      'Dr. Hassan Ali': 'https://randomuser.me/api/portraits/women/28.jpg',
      'Dr. Oncall': 'https://randomuser.me/api/portraits/men/82.jpg'
    };
    return avatars[doctorName] || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(doctorName);
  }

  getDoctorSpecialty(doctorName: string): string {
    const specialties: { [key: string]: string } = {
      'Dr. Priya Sharma': 'Cardiology',
      'Dr. Arun Mehta': 'Neurology',
      'Dr. Vikram Singh': 'Orthopedics',
      'Dr. Ryan Patel': 'General Medicine',
      'Dr. Meera Singh': 'General Surgery',
      'Dr. Hassan Ali': 'Pediatrics',
      'Dr. Oncall': 'Emergency'
    };
    return specialties[doctorName] || 'General Medicine';
  }

  onDoctorChange(doctorName: string) {
    this.editDept = this.getDoctorSpecialty(doctorName);
  }

  closeUpdateModal() {
    this.showUpdateModal = false;
    this.editingAppt = null;
  }

  saveUpdateModal() {
    if (this.editingAppt) {
      this.editingAppt.department = this.editDept;
      this.editingAppt.doctor = this.editDoctor;
      this.editingAppt.time = this.editTime;
      this.applyFilters();
      this.closeUpdateModal();
    }
  }

  onAction(action: string, appt: Appointment) {
    if (action === 'Cancel') {
      this.removeAppointment(appt);
    } else if (action === 'Update') {
      this.editingAppt = appt;
      this.editDept = appt.department;
      this.editDoctor = appt.doctor;
      this.editTime = appt.time;
      this.showUpdateModal = true;
    }
    this.openMoreId = null;
  }

  onImgError(event: Event, name: string) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name) + '&background=E5E7EB&color=374151&size=54';
  }

  onDocImgError(event: Event, name: string) {
    const img = event.target as HTMLImageElement;
    img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=E5E7EB&color=374151&size=38`;
  }

  // Quick Action click
  onActionClick(action: QuickAction) {
    if (action.label === 'Walk-in Patient') {
      this.addWalkInPatient();
    }
  }
}
