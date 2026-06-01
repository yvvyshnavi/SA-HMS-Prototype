import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-registration.html',
  
})
export class PatientRegistration implements OnInit {
  registrationForm!: FormGroup;
  imageUrl: string | ArrayBuffer | null = null;
  submitted = false;

  departmentDoctors: { [key: string]: string[] } = {
    'Neurology': ['DR.M Shekar Rao', 'DR.N Mehta', 'DR.S Gupta'],
    'Cardiology': ['DR.A Smith', 'DR.V Kumar', 'DR.P Reddy'],
    'Orthopedics': ['DR.B Jones', 'DR.K Sharma'],
    'Pediatrics': ['DR.C Davis', 'DR.R Singh'],
    'Oncology': ['DR.E Taylor', 'DR.M Patel'],
    'Dermatology': ['DR.F Wilson'],
    'General Medicine': ['DR.G Thomas', 'DR.H White'],
    'ENT': ['DR.I Brown', 'DR.J Green']
  };
  availableDoctors: string[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      // Patient Basic Information
      firstName: ['', Validators.required],
      lastName: [''],
      patientId: ['', Validators.required],
      registrationNo: ['', Validators.required],
      gender: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      maritalStatus: ['', Validators.required],
      bloodGroup: ['', Validators.required],
      nationality: ['', Validators.required],
      age: ['', Validators.required],
      identityProofType: ['', Validators.required],
      religion: ['', Validators.required],
      occupation: ['', Validators.required],
      identityProofNo: ['', Validators.required],

      // Contact Information
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      alternateNumber: ['', Validators.pattern('^[0-9]{10}$')],
      emailAddress: ['', [Validators.required, Validators.email]],

      // Emergency Details
      guardianName: ['', Validators.required],
      relationship: ['', Validators.required],
      emergencyMobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],

      // Address Information
      addressLine1: ['', Validators.required],
      addressLine2: [''],
      areaLocality: ['', Validators.required],
      landmark: [''],
      city: ['', Validators.required],
      district: ['', Validators.required],
      country: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],

      // Appointment/Consultation Details
      department: ['', Validators.required],
      otherDepartment: [''],
      doctor: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      appointmentTime: ['', Validators.required],
      consultationType: ['', Validators.required],
      priorityType: ['', Validators.required],

      // Patient Category Details
      patientCategory: ['', Validators.required],
      visitType: ['', Validators.required],
      payerType: ['', Validators.required],

      // Billing Information
      registrationFee: ['', Validators.required],
      consultationFee: ['', Validators.required],
      discount: [''],
      tax: ['', Validators.required],
      totalAmount: ['', Validators.required],
      advanceAmount: [''],
      paymentMode: ['', Validators.required]
    });

    this.registrationForm.get('department')?.valueChanges.subscribe(dept => {
      if (dept === 'Others') {
        this.availableDoctors = [];
        this.registrationForm.get('otherDepartment')?.setValidators([Validators.required]);
      } else {
        this.availableDoctors = this.departmentDoctors[dept] || [];
        this.registrationForm.get('otherDepartment')?.clearValidators();
      }
      this.registrationForm.get('otherDepartment')?.updateValueAndValidity();
      this.registrationForm.get('doctor')?.setValue('');
    });

    this.registrationForm.get('dateOfBirth')?.valueChanges.subscribe(dob => {
      if (dob) {
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        this.registrationForm.get('age')?.setValue(age >= 0 ? age : 0);
      } else {
        this.registrationForm.get('age')?.setValue('');
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imageUrl = e.target?.result ?? null;
      };
      reader.readAsDataURL(file);
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.registrationForm.get(controlName);
    return !!(control && control.invalid && (control.touched || this.submitted));
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.registrationForm.valid) {
      console.log('Form Submitted', this.registrationForm.value);
      alert('Registration Saved Successfully!\nCheck console for data.');
    } else {
      this.registrationForm.markAllAsTouched();
      alert('Please fill all required fields correctly.');
    }
  }

  onClear(): void {
    this.submitted = false;
    this.registrationForm.reset();
    this.imageUrl = null;
  }

  onPrint(): void {
    window.print();
  }

  onSaveDraft(): void {
    console.log('Draft Saved', this.registrationForm.value);
    alert('Draft Saved!');
  }
}
