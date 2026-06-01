import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, distinctUntilChanged } from 'rxjs/operators';

/**
 * Navigation Service
 * 
 * Provides centralized navigation methods for the HMS application.
 * Makes it easy to navigate between modules and track route changes.
 */
@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  constructor(private router: Router) { }

  // ──────────────────────────────────────────────────────────────────
  // PATIENTS MODULE NAVIGATION
  // ──────────────────────────────────────────────────────────────────

  goToPatientRegistration(): void {
    this.router.navigate(['/patients']);
  }

  goToPatientList(): void {
    this.router.navigate(['/patients/list']);
  }

  goToAllPatients(): void {
    this.router.navigate(['/patients/all']);
  }

  goToOPDPatients(): void {
    this.router.navigate(['/patients/opd']);
  }

  goToIPDPatients(): void {
    this.router.navigate(['/patients/ipd']);
  }

  goToDischargeSummary(): void {
    this.router.navigate(['/patients/discharge']);
  }

  // ──────────────────────────────────────────────────────────────────
  // APPOINTMENTS MODULE NAVIGATION
  // ──────────────────────────────────────────────────────────────────

  goToAppointmentsList(): void {
    this.router.navigate(['/appointments/list']);
  }

  goToBookAppointment(): void {
    this.router.navigate(['/appointments/book']);
  }

  goToTodaysSchedule(): void {
    this.router.navigate(['/appointments/today']);
  }

  goToDoctorSchedule(): void {
    this.router.navigate(['/appointments/doctor']);
  }

  // ──────────────────────────────────────────────────────────────────
  // BILLING MODULE NAVIGATION
  // ──────────────────────────────────────────────────────────────────

  goToInvoices(): void {
    this.router.navigate(['/billing/invoices']);
  }

  goToNewInvoice(): void {
    this.router.navigate(['/billing/new']);
  }

  goToPaymentHistory(): void {
    this.router.navigate(['/billing/payments']);
  }

  goToInsuranceClaims(): void {
    this.router.navigate(['/billing/insurance']);
  }

  // ──────────────────────────────────────────────────────────────────
  // LABORATORY MODULE NAVIGATION
  // ──────────────────────────────────────────────────────────────────

  goToLabDashboard(): void {
    this.router.navigate(['/laboratory']);
  }

  goToLabOrders(): void {
    this.router.navigate(['/laboratory/orders']);
  }

  goToLabReports(): void {
    this.router.navigate(['/laboratory/reports']);
  }

  goToSampleTracking(): void {
    this.router.navigate(['/laboratory/samples']);
  }

  // ──────────────────────────────────────────────────────────────────
  // PHARMACY MODULE NAVIGATION
  // ──────────────────────────────────────────────────────────────────

  goToDrugInventory(): void {
    this.router.navigate(['/pharmacy/inventory']);
  }

  goToPrescriptions(): void {
    this.router.navigate(['/pharmacy/prescriptions']);
  }

  goToDrugDispense(): void {
    this.router.navigate(['/pharmacy/dispense']);
  }

  goToPurchaseOrders(): void {
    this.router.navigate(['/pharmacy/purchase']);
  }

  goToExpiryAlerts(): void {
    this.router.navigate(['/pharmacy/expiry']);
  }

  // ──────────────────────────────────────────────────────────────────
  // DASHBOARD NAVIGATION
  // ──────────────────────────────────────────────────────────────────

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  // ──────────────────────────────────────────────────────────────────
  // GENERIC NAVIGATION METHODS
  // ──────────────────────────────────────────────────────────────────

  /**
   * Navigate to any route
   * @param path Route path or array of path segments
   * @param queryParams Optional query parameters
   */
  navigateTo(path: string | any[], queryParams?: any): void {
    this.router.navigate(Array.isArray(path) ? path : [path], { queryParams });
  }

  /**
   * Get current active route as Observable
   */
  getActiveRoute(): Observable<string> {
    return this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map((event: any) => event.urlAfterRedirects),
      distinctUntilChanged()
    );
  }

  /**
   * Check if a route is active
   */
  isRouteActive(route: string): boolean {
    return this.router.url === route;
  }

  /**
   * Go back to previous page
   */
  goBack(): void {
    window.history.back();
  }
}
