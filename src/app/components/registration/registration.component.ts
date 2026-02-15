import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent implements OnInit{
registrationForm: FormGroup;
  showPassword: boolean = false;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.registrationForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
      ]],
      confirmPassword: ['', Validators.required],
      role: ['', Validators.required],
      agreeToTerms: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.router.navigate(['/dashboard']);
    }
  }

  // Custom validator to check if passwords match
  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      this.isLoading = true;

      // Simulate API call
      setTimeout(() => {
        const formData = this.registrationForm.value;
        
        // Remove confirmPassword from the data to be saved
        const { confirmPassword, agreeToTerms, ...userData } = formData;

        // In real app, this would be an API call to register user
        console.log('Registration attempt:', userData);

        // Simulate successful registration
        const user = {
          id: this.generateUserId(),
          name: userData.name,
          email: userData.email,
          role: userData.role,
          registrationDate: new Date(),
          isActive: true
        };

        // Save user to localStorage (in real app, use proper auth service)
        this.saveUserToLocalStorage(user);
        
        this.isLoading = false;
        
        // Show success message
        alert(`Account created successfully! Welcome, ${userData.name}!`);
        
        // Redirect to login page
        this.router.navigate(['/login']);
      }, 2000);
    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched(this.registrationForm);
    }
  }

  setRole(role: string): void {
    this.registrationForm.patchValue({
      role: role
    });
  }

  generateUserId(): string {
    return 'USER_' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  saveUserToLocalStorage(user: any): void {
    // In real app, this would be an API call
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    existingUsers.push(user);
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
  }

  getPasswordStrength(): number {
    const password = this.registrationForm.get('password')?.value;
    if (!password) return 0;

    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 15;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^A-Za-z0-9]/.test(password)) strength += 15;

    return Math.min(strength, 100);
  }

  getPasswordStrengthClass(): string {
    const strength = this.getPasswordStrength();
    if (strength < 40) return 'weak';
    if (strength < 70) return 'medium';
    return 'strong';
  }

  getPasswordStrengthText(): string {
    const strength = this.getPasswordStrength();
    if (strength < 40) return 'Weak password';
    if (strength < 70) return 'Medium strength';
    return 'Strong password';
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
