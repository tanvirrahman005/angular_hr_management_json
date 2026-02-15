import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './components/home/home.component';
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';
import { EmployeeDetailsComponent } from './components/employee-details/employee-details.component';
import { TodayAttendanceComponent } from './components/today-attendance/today-attendance.component';
import { ReportsAttendanceComponent } from './components/reports-attendance/reports-attendance.component';
import { ScheduleAttendanceComponent } from './components/schedule-attendance/schedule-attendance.component';
import { LoginComponent } from './components/login/login.component';
import { HttpClientModule } from '@angular/common/http';
import { RegistrationComponent } from './components/registration/registration.component';
import { PayrollComponent } from './components/payroll/payroll.component';
import { ViewPayslipComponent } from './components/view-payslip/view-payslip.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    DashboardComponent,
    EmployeeListComponent,
    HomeComponent,
    AddEmployeeComponent,
    EmployeeDetailsComponent,
    TodayAttendanceComponent,
    ReportsAttendanceComponent,
    ScheduleAttendanceComponent,
    LoginComponent,
    RegistrationComponent,
    PayrollComponent,
    ViewPayslipComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
