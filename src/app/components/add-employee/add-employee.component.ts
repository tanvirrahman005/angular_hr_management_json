import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.scss']
})
export class AddEmployeeComponent {
  employeeForm!: FormGroup;
  profilePreview: string | ArrayBuffer | null = null;
  calculatedAge: number = 0;
  maxDate: string;
  id: any = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private employeeService: EmployeeService,
    private acRoute: ActivatedRoute
  ) {
    // Set max date to today for date inputs
    this.maxDate = new Date().toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.id = this.acRoute.snapshot.paramMap.get('id');
    this.initializeForm();
    // this.generateEmployeeId();
    if(this.id){
      this.employeeService.getById(this.id).subscribe((value) => {this.employeeForm.patchValue(value)});
    }
  }

  initializeForm(): void {
    this.employeeForm = this.fb.group({
      // Personal Information
      image: [''],
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      // phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s-()]+$/)]],
      phone: ['', [Validators.required]],
      dateOfBirth: ['', [Validators.required]],
      location: ['', [Validators.required]],

      // Employment Information
      designation: ['', [Validators.required]],
      department: ['', [Validators.required]],
      joiningDate: ['', [Validators.required]],
      // employeeId: [''],
      status: ['Active'],
      salary: [''],

      // Additional Information
      emergencyContact: [''],
      emergencyPhone: [''],
      workType: ['Full-time'],
      reportingManager: [''],
      notes: ['']
    });

    // Calculate age when date of birth changes
    this.employeeForm.get('dateOfBirth')?.valueChanges.subscribe(() => {
      this.calculateAge();
    });
  }

  calculateAge(): void {
    const dobValue = this.employeeForm.get('dateOfBirth')?.value;
    if (dobValue) {
      const dob = new Date(dobValue);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
      }

      this.calculatedAge = age;
    } else {
      this.calculatedAge = 0;
    }
  }

  generateEmployeeId(): void {
    // Generate a random employee ID (in real app, this would come from backend)
    const prefix = 'EMP';
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const employeeId = `${prefix}${randomNum}`;
    this.employeeForm.patchValue({ employeeId });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.profilePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      const formData = this.employeeForm.value;

      // Add calculated age to form data
      formData.age = this.calculatedAge;

      // Add default image if no profile picture selected

      // if (!this.profilePreview) {
      //   formData.image = 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face';
      // } else {
      //   formData.image = this.profilePreview;
      // }

      // Generate ID if not already set

      // if (!formData.employeeId) {
      //   this.generateEmployeeId();
      // }

      // Here you would typically send the data to your backend service
      console.log('Employee Data:', formData);
      if(this.id){
        this.employeeService.update(this.id, this.employeeForm.value).subscribe();
      } else{
        this.employeeService.create(this.employeeForm.value).subscribe();
      }
      // Show success message and redirect
      if(this.id){
        alert('Employee updated succcessfully!!');
      } else{
        alert('Employee added successfully!');
      }
      
      this.router.navigate(['/employees/list']);
    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched(this.employeeForm);
    }
  }

  onCancel(): void {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      this.router.navigate(['/employees/list']);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }
}
