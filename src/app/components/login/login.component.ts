import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginShareService } from 'src/app/services/login-share.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent{
  // loginForm: FormGroup;
  // showPassword: boolean = false;
  // isLoading: boolean = false;

  // // Demo accounts data
  // demoAccounts = {
  //   employee: {
  //     name: 'John Employee',
  //     email: 'employee@company.com',
  //     password: 'employee123',
  //     role: 'employee'
  //   },
  //   hr: {
  //     name: 'Sarah HR Manager',
  //     email: 'hr@company.com',
  //     password: 'hrmanager123',
  //     role: 'hr'
  //   },
  //   admin: {
  //     name: 'Admin User',
  //     email: 'admin@company.com',
  //     password: 'admin123',
  //     role: 'admin'
  //   }
  // };

  // constructor(
  //   private fb: FormBuilder,
  //   private router: Router
  // ) {
  //   this.loginForm = this.fb.group({
  //     name: ['', [Validators.required, Validators.minLength(2)]],
  //     email: ['', [Validators.required, Validators.email]],
  //     password: ['', [Validators.required, Validators.minLength(6)]],
  //     role: ['', Validators.required],
  //     rememberMe: [false]
  //   });
  // }

  // ngOnInit(): void {
  //   // Check if user is already logged in
  //   const savedUser = localStorage.getItem('currentUser');
  //   if (savedUser) {
  //     const user = JSON.parse(savedUser);
  //     this.router.navigate(['/dashboard']);
  //   }
  // }

  // togglePasswordVisibility(): void {
  //   this.showPassword = !this.showPassword;
  // }

  // onSubmit(): void {
  //   if (this.loginForm.valid) {
  //     this.isLoading = true;

  //     // Simulate API call
  //     setTimeout(() => {
  //       const formData = this.loginForm.value;
        
  //       // In real app, this would be an API call to authenticate
  //       console.log('Login attempt:', formData);

  //       // Simulate successful login
  //       const user = {
  //         name: formData.name,
  //         email: formData.email,
  //         role: formData.role,
  //         loginTime: new Date()
  //       };

  //       // Save user to localStorage (in real app, use proper auth service)
  //       localStorage.setItem('currentUser', JSON.stringify(user));
        
  //       // Set role in localStorage for navbar
  //       localStorage.setItem('userRole', formData.role);

  //       this.isLoading = false;
        
  //       // Show success message
  //       alert(`Welcome back, ${formData.name}! (Role: ${this.getRoleDisplayName(formData.role)})`);
        
  //       // Redirect to dashboard
  //       this.router.navigate(['/dashboard']);
  //     }, 1500);
  //   } else {
  //     // Mark all fields as touched to show validation errors
  //     this.markFormGroupTouched(this.loginForm);
  //   }
  // }

  // fillDemo(role: string): void {
  //   const demo = this.demoAccounts[role as keyof typeof this.demoAccounts];
  //   this.loginForm.patchValue({
  //     name: demo.name,
  //     email: demo.email,
  //     password: demo.password,
  //     role: demo.role
  //   });
  // }

  // getRoleDisplayName(role: string): string {
  //   const roleNames: { [key: string]: string } = {
  //     'employee': 'Employee',
  //     'hr': 'HR Manager',
  //     'admin': 'Administrator'
  //   };
  //   return roleNames[role] || role;
  // }

  // private markFormGroupTouched(formGroup: FormGroup): void {
  //   Object.keys(formGroup.controls).forEach(key => {
  //     const control = formGroup.get(key);
  //     if (control instanceof FormGroup) {
  //       this.markFormGroupTouched(control);
  //     } else {
  //       control?.markAsTouched();
  //     }
  //   });
  // }


  loginForm!: FormGroup;
  roles: string[] = ["employee", "admin", "hr"];
  constructor(private fb: FormBuilder, private loginShare: LoginShareService, private router: Router){
    this.loginForm = this.fb.group({
      name: ['', Validators.required],
      email: ['',Validators.required],
      password: ['', [Validators.required, Validators.minLength(3)]],
      role: ['', Validators.required]
    });
  }

  sendMessage(value: any){
    this.loginShare.changeMessage(value);
  }

  onSubmit(){
    if(this.loginForm.valid){
      const formData = this.loginForm.value;
      console.log('Login Form Data:', this.loginForm.value);
      this.sendMessage([formData.role, formData.name, formData.password, formData.email]);
      alert(`Welcome ${this.loginForm.value.name}! Role: ${this.loginForm.value.role}`);
      this.loginForm.reset();
      this.router.navigate(['/home']);
    } else{
      this.loginForm.markAllAsTouched();
      return;
    }
  }






}
