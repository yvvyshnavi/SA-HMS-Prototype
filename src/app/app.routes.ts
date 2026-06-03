import { Routes } from '@angular/router';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { ModulePlaceholder } from './shared/components/module-placeholder/module-placeholder';
import { DashboardComponent } from './modules/dashboard/pages/dashboard-home/dashboard-home';
import { PatientRegistration } from './modules/patients/pages/patient-registration/patient-registration';
import { PatientList } from './modules/patients/pages/patient-list/patient-list';
import { IpdPatientsComponent } from './modules/patients/pages/ipd-patients/ipd-patients';
import { AllPatientsComponent } from './modules/patients/pages/all-patients/all-patients';
import { DischargeSummaryComponent } from './modules/patients/pages/discharge-summary/discharge-summary';
import { DenominationComponent } from './modules/patients/pages/denomination/denomination.component';
import { LabDashboardComponent } from './modules/laboratory/pages/lab dashboard/lab dasboard';
import { LabOrdersComponent } from './modules/laboratory/pages/lab orders/lab orders';
import { SampleTrackingComponent } from './modules/laboratory/pages/sample tracking/sample tracking';
import { AllAppointmentsComponent } from './modules/appointments/pages/all appointments/all appointments';
import { AppointmentsDashboardComponent } from './modules/appointments/pages/dashboard visiting and waiting/dashboard';
import { DoctorScheduleComponent } from './modules/appointments/pages/doctor schedule/doctor schedule';
import { TodayScheduleComponent } from './modules/appointments/pages/todays schedule/todays schedule';
import { BookAppointmentsComponent } from './modules/appointments/pages/book appointments/book appointments';
import { NewInvoiceComponent } from './modules/billing/pages/new invoice/newinvoice';
import { PaymentHistoryComponent } from './modules/billing/pages/payment history/payment';
import { InsuranceClaimsComponent } from './modules/billing/pages/insurance claims/insurance';
import { InvoiceListComponent } from './modules/billing/pages/invoice list/invoice';
import { DrugInventoryComponent } from './modules/pharmacy/pages/drug inventory/drug inventory';
import { PrescriptionsComponent } from './modules/pharmacy/pages/prescriptions/prescriptions';
import { DrugDispenseComponent } from './modules/pharmacy/pages/drug dispense/drug dispense';
import { PurchaseOrdersComponent } from './modules/pharmacy/pages/purchase orders/purchase orders';
import { ExpiryAlertsComponent } from './modules/pharmacy/pages/expiry alerts/expiry alerts';
import { DoctorListComponent } from './modules/doctors/pages/doctor list/doctor list';
import { AddDoctorComponent } from './modules/doctors/pages/add doctor/add doctor';
import { NurseAllocationComponent } from './modules/nursing/pages/nurse allocation/nurse allocation';
import { ShiftRosterComponent } from './modules/nursing/pages/shift roster/shift roster';
import { WardAllocationComponent } from './modules/nursing/pages/ward allocation/ward allocation';
import { ICUBedsComponent } from './modules/icu/pages/icu beds/icu beds';
import { PatientMonitorComponent } from './modules/icu/pages/patient monitor/patient monitor';
import { VentilatorsComponent } from './modules/icu/pages/ventilators/ventilators';
import { OTScheduleComponent } from './modules/operation theatre/pages/ot schedule/ot schedule';
import { OTBookingComponent } from './modules/operation theatre/pages/ot booking/ot booking';
import { PostOpCareComponent } from './modules/operation theatre/pages/post-op care/post-op care';
import { MriScansComponent } from './modules/radiolaogy/pages/mri scans/mri scans';
import { XRayComponent } from './modules/radiolaogy/pages/x-ray/x-ray';
import { ReportsComponent } from './modules/radiolaogy/pages/reports/reports';
import { DicomViewerComponent } from './modules/radiolaogy/pages/dicom viewer/dicom viewer';
import { ScanOrdersComponent } from './modules/radiolaogy/pages/scan orders/scan orders';
import { OpdPatientsComponent } from './modules/patients/pages/opd-patients/opd-patients';
import { LabRegistrationComponent } from './modules/laboratory/pages/lab-registration/lab-registration';
import { NursingStationManagementComponent } from './modules/nursing/pages/nursing station management/nursing station';
import { ResultEntryComponent } from './modules/laboratory/pages/result entry/result entry';
export const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [

      // Default Route
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      // Dashboard
      {
        path: 'dashboard',
        component: DashboardComponent,
      },

      // Patients
      {
        path: 'patients',
        children: [
          {
            path: 'registration',
            component: PatientRegistration,
          },
          {
            path: 'list',
            component: PatientList,
          },
          {
            path: 'opd',
            component:OpdPatientsComponent,
          },
          {
            path: 'ipd',
            component: IpdPatientsComponent,
          },
          {
            path: 'all',
            component: AllPatientsComponent,
          },
          {
            path: 'discharge',
            component: DischargeSummaryComponent,
          },
          {
            path: 'denomination',
            component: DenominationComponent,
          },
        ],
      },

      // Appointments
      {
        path: 'appointments',
        children: [

          {
            path: 'list',
            component: AllAppointmentsComponent,
          },
          {
            path: 'wait-and-visit',
            component: AppointmentsDashboardComponent,
          },
          {
            path: 'book',
            component: BookAppointmentsComponent,
          },
          {
            path: 'today',
            component: TodayScheduleComponent,
          },
          {
            path: 'doctor',
            component: DoctorScheduleComponent,
          },
        ],
      },

      {
        path: 'billing',
        children: [

          {
            path: 'invoices',
            component: InvoiceListComponent,
          },
          {
            path: 'new',
            component: NewInvoiceComponent,
          },
          {
            path: 'payments',
            component: PaymentHistoryComponent,
          },
          {
            path: 'insurance',
            component: InsuranceClaimsComponent,
          },
        ],
      },


      // Laboratory
      {
        path: 'laboratory',
        children: [
          {
            path: '',
            component: LabDashboardComponent,
          },
          {
            path: 'dashboard',
            component: LabDashboardComponent,
          },
          {
            path: 'labregistration',
            component:LabRegistrationComponent,
          },
          {
            path: 'orders',
            component: LabOrdersComponent,
          },
          {
            path: 'sample-tracking',
            component: SampleTrackingComponent,
          },
          {
            path: 'report entry',
            component: ResultEntryComponent,
          },
        ],
      },

      // Pharmacy
      {
        path: 'pharmacy',
        children: [

          {
            path: 'inventory',
            component: DrugInventoryComponent,
          },
          {
            path: 'prescriptions',
            component: PrescriptionsComponent,
          },
          {
            path: 'dispense',
            component: DrugDispenseComponent,
          },
          {
            path: 'purchase',
            component: PurchaseOrdersComponent,
          },
          {
            path: 'expiry',
            component: ExpiryAlertsComponent,
          },
        ],
      },

      // Doctors
      {
        path: 'doctors',
        children: [

          {
            path: 'list',
            component: DoctorListComponent,
          },
          {
            path: 'add',
            component: AddDoctorComponent,
          },
          {
            path: 'schedule',
            component: DoctorScheduleComponent,
          },
        ],
      },
      // Nursing
      {
        path: 'nursing',
        children: [
          {
            path: 'allocation',
            component: NurseAllocationComponent,
          },
          {
            path: 'wards',
            component: WardAllocationComponent,
          },
          {
            path: 'station',
            component:NursingStationManagementComponent,
          },
          {
            path: 'roster',
            component: ShiftRosterComponent,
          },
        ],
      },



      // ICU
      {
        path: 'icu',
        children: [

          {
            path: 'beds',
            component: ICUBedsComponent,
          },
          {
            path: 'monitor',
            component: PatientMonitorComponent,
          },
          {
            path: 'ventilators',
            component: VentilatorsComponent,
          },

        ],
      },


      // Operation Theatre
      {
        path: 'ot',
        children: [

          {
            path: 'schedule',
            component: OTScheduleComponent,
          },
          {
            path: 'booking',
            component: OTBookingComponent,
          },
          {
            path: 'postop',
            component: PostOpCareComponent,
          },

        ],
      },

      // Radiology
      {
        path: 'radiology',
        children: [
         
          {
            path: 'orders',
            component: ScanOrdersComponent,
          },
          {
            path: 'dicom',
            component: DicomViewerComponent,
          },
          {
            path: 'reports',
            component: ReportsComponent,
          },
          {
            path: 'xray',
            component: XRayComponent,
          },
          {
            path: 'mri',
            component: MriScansComponent,
          },
        ],
      },
      // Settings
      {
        path: 'settings',
        component: ModulePlaceholder,
        data: { title: 'Settings' },
      },

    ],
  },
];