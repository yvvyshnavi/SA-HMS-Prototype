import { Component, OnInit, OnDestroy, HostListener, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';


// ─── Interfaces ───────────────────────────────────────────────
export interface SidebarChild {
  label: string;
  route: string;
  badge?: string;
  badgeType?: 'success' | 'warning' | 'danger' | 'info';
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  badge?: string;
  badgeType?: 'success' | 'warning' | 'danger' | 'info';
  children?: SidebarChild[];
  section?: string;          // section divider label above this item
  isExpanded?: boolean;
}

// ─── Component ────────────────────────────────────────────────
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class SidebarComponent implements OnInit, OnDestroy {

  @Output() collapsedChange = new EventEmitter<boolean>();

  // ── State ──────────────────────────────────────────────────
  isCollapsed = false;
  isMobileOpen = false;
  activeRoute = '/dashboard';
  hoveredItem = '';

  private routerSub!: Subscription;

  // ── HMS Sidebar Menu ───────────────────────────────────────
  menuItems: SidebarItem[] = [
    // ── MAIN MENU ─────────────────────────────────────────────

    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard',
      section: 'MAIN MENU'
    },

    {
      id: 'patients',
      label: 'Patients',
      icon: 'patients',
      badge: '1.2k',
      badgeType: 'info',
      children: [
        {
          label: 'Patient Registration',
          route: '/patients/registration'
        },
        {
          label: 'All Patients',
          route: '/patients/all'
        },
        {
          label: 'OPD Patients',
          route: '/patients/opd'
        },
        {
          label: 'IPD Patients',
          route: '/patients/ipd'
        },
        {
          label: 'Discharge Summary',
          route: '/patients/discharge'
        },
        {
          label: 'Cash Denomination',
          route: '/patients/denomination'
        }
      ]
    },

    //appointments
    {
      id: 'appointments',
      label: 'Appointments',
      icon: 'appointments',
      badge: '8',
      badgeType: 'warning',
      children: [
        {
          label: 'All Appointments',
          route: '/appointments/list'
        },
        {
          label: 'Visit and Wait',
          route: '/appointments/wait-and-visit'
        },
        {
          label: 'Book Appointment',
          route: '/appointments/book'
        },
        {
          label: 'Todays Schedule',
          route: '/appointments/today'
        },
        {
          label: 'Doctor Schedule',
          route: '/appointments/doctor'
        }
      ]
    },

    //billing
    {
      id: 'billing',
      label: 'Billing',
      icon: 'billing',
      children: [

        {
          label: 'Invoice List',
          route: '/billing/invoices'
        },
        {
          label: 'New Invoice',
          route: '/billing/new'
        },
        {
          label: 'Payment History',
          route: '/billing/payments'
        },
        {
          label: 'Insurance Claims',
          route: '/billing/insurance'
        }
      ]
    },

    //laboratory
    {
      id: 'laboratory',
      label: 'Laboratory',
      icon: 'laboratory',
      badge: '3',
      badgeType: 'danger',
      children: [
        {
          label: 'Lab Dashboard',
          route: '/laboratory'
        },
         {
          label: 'Lab Registration',
          route: '/laboratory/labregistration'
        },
        {
          label: 'Lab Orders',
          route: '/laboratory/orders'
        },
        {
          label: 'Report Entry',
          route: '/laboratory/report entry'
        },
        {
          label: 'Sample Tracking',
          route: '/laboratory/sample-tracking'
        }
      ]
    },

    //pharmacy
    {
      id: 'pharmacy',
      label: 'Pharmacy',
      icon: 'pharmacy',
      children: [

        {
          label: 'Drug Inventory',
          route: '/pharmacy/inventory'
        },
        {
          label: 'Prescriptions',
          route: '/pharmacy/prescriptions'
        },
        {
          label: 'Drug Dispense',
          route: '/pharmacy/dispense'
        },
        {
          label: 'Purchase Orders',
          route: '/pharmacy/purchase'
        },
        {
          label: 'Expiry Alerts',
          route: '/pharmacy/expiry',
          badge: '5',
          badgeType: 'danger'
        }
      ]
    },

    // ── CLINICAL ───────────────────────────────────────────────
    {
      id: 'doctors',
      label: 'Doctors',
      icon: 'doctors',
      children: [

        {
          label: 'Doctor List',
          route: '/doctors/list'
        },
        {
          label: 'Add Doctor',
          route: '/doctors/add'
        },
        {
          label: 'Doctor Schedule',
          route: '/doctors/schedule'
        },

      ],
      section: 'CLINICAL'
    },

    //nursing
    {
      id: 'nurses',
      label: 'Nursing',
      icon: 'nurses',
      children: [

        {
          label: 'Nurse Allocation',
          route: '/nursing/allocation'
        },
        {
          label: 'Shift Roster',
          route: '/nursing/roster'
        },
        {
          label: 'Nursing Station Management',
          route: '/nursing/station'
        },

        {
          label: 'Ward Management',
          route: '/nursing/wards'
        },

      ]
    },
    {
      id: 'icu',
      label: 'ICU',
      icon: 'icu',
      badge: '2',
      badgeType: 'danger',
      children: [

        {
          label: 'ICU Beds',
          route: '/icu/beds'
        },
        {
          label: 'Patient Monitor',
          route: '/icu/monitor'
        },
        {
          label: 'Ventilators',
          route: '/icu/ventilators'
        },

      ]
    },
    {
  id: 'operation',
  label: 'Operation Theatre',
  icon: 'operation',
  children: [
   
    {
      label: 'OT Schedule',
      route: '/ot/schedule'
    },
    {
      label: 'OT Booking',
      route: '/ot/booking'
    },
    {
      label: 'Post-Op Care',
      route: '/ot/postop'
    }
    
   
  ]
},
  {
  id: 'radiology',
  label: 'Radiology',
  icon: 'radiology',
  children: [
    {
      label: 'Radiology Dashboard',
      route: '/radiology'
    },
    {
      label: 'Scan Orders',
      route: '/radiology/orders'
    },
    {
      label: 'DICOM Viewer',
      route: '/radiology/dicom'
    },
    {
      label: 'Reports',
      route: '/radiology/reports'
    },
    {
      label: 'X-Ray',
      route: '/radiology/xray'
    },
    {
      label: 'MRI Scans',
      route: '/radiology/mri'
    }
  ]
},
   

    // ── MANAGEMENT ─────────────────────────────────────────────
    {
      id: 'ambulance',
      label: 'Ambulance',
      icon: 'ambulance',
      route: '/ambulance',
      section: 'MANAGEMENT'
    },
    {
      id: 'bed-management',
      label: 'Bed Management',
      icon: 'bed-management',
      children: [
        { label: 'Bed Status', route: '/beds/status' },
        { label: 'Bed Booking', route: '/beds/booking' },
        { label: 'Ward Setup', route: '/beds/wards' }
      ]
    },
    {
      id: 'staff',
      label: 'Staff & HR',
      icon: 'staff',
      children: [
        { label: 'All Staff', route: '/staff/list' },
        { label: 'Attendance', route: '/staff/attendance' },
        { label: 'Payroll', route: '/staff/payroll' },
        { label: 'Leave Management', route: '/staff/leave' }
      ]
    },
    {
      id: 'inventory',
      label: 'Inventory',
      icon: 'inventory',
      children: [
        { label: 'Stock List', route: '/inventory/stock' },
        { label: 'Suppliers', route: '/inventory/suppliers' },
        { label: 'Purchase Orders', route: '/inventory/purchase' },
        { label: 'Low Stock Alerts', route: '/inventory/alerts', badge: '7', badgeType: 'warning' }
      ]
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: 'reports',
      children: [
        { label: 'Daily Report', route: '/reports/daily' },
        { label: 'Revenue Report', route: '/reports/revenue' },
        { label: 'Patient Report', route: '/reports/patient' },
        { label: 'MIS Reports', route: '/reports/mis' }
      ]
    },

    // ── SYSTEM ─────────────────────────────────────────────────
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings',
      route: '/settings',
      section: 'SYSTEM'
    },
    {
      id: 'audit',
      label: 'Audit Logs',
      icon: 'audit',
      route: '/audit'
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: 'help',
      route: '/help'
    }
  ];

  // ── Lifecycle ──────────────────────────────────────────────
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.activeRoute = this.router.url;

    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        this.activeRoute = e.urlAfterRedirects;
        this.isMobileOpen = false;   // close on mobile after nav
      });

    // Auto-expand the active parent
    this.menuItems.forEach(item => {
      if (item.children) {
        item.isExpanded = item.children.some(c => c.route === this.activeRoute);
      }
    });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  // ── Keyboard nav ───────────────────────────────────────────
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isMobileOpen) this.isMobileOpen = false;
  }

  // ── Methods ────────────────────────────────────────────────
  toggleCollapse(): void {
    this.isCollapsed = !this.isCollapsed;
    if (this.isCollapsed) {
      // Collapse all sub-menus when sidebar collapses
      this.menuItems.forEach(i => i.isExpanded = false);
    }
    this.collapsedChange.emit(this.isCollapsed);
  }

  toggleMobile(): void {
    this.isMobileOpen = !this.isMobileOpen;
  }

  toggleExpand(item: SidebarItem): void {
    if (this.isCollapsed) {
      // In collapsed mode, clicking navigates if no children, else uncollapse
      if (!item.children && item.route) {
        this.navigateTo(item.route);
        return;
      }
      this.isCollapsed = false;
      this.collapsedChange.emit(false);
    }

    if (item.children) {
      // Accordion: close others
      this.menuItems.forEach(i => {
        if (i.id !== item.id) i.isExpanded = false;
      });
      item.isExpanded = !item.isExpanded;
    } else if (item.route) {
      this.navigateTo(item.route);
    }
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  isActive(item: SidebarItem): boolean {
    if (item.route) return this.activeRoute === item.route;
    if (item.children) {
      return item.children.some(c => this.activeRoute.startsWith(c.route));
    }
    return false;
  }

  isChildActive(route: string): boolean {
    return this.activeRoute === route;
  }

  getSectionItems(section: string): SidebarItem[] {
    return this.menuItems.filter(i => i.section === section);
  }

  hasSectionDivider(item: SidebarItem): boolean {
    return !!item.section;
  }

  getBadgeClass(type?: string): string {
    const map: Record<string, string> = {
      success: 'badge-success',
      warning: 'badge-warning',
      danger: 'badge-danger',
      info: 'badge-info'
    };
    return map[type ?? 'info'] ?? 'badge-info';
  }

  trackById(_i: number, item: SidebarItem): string {
    return item.id;
  }

  trackByRoute(_i: number, child: SidebarChild): string {
    return child.route;
  }
}