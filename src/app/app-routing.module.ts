import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { HomeComponent } from './components/home/home.component';
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';
import { EmployeeDetailsComponent } from './components/employee-details/employee-details.component';
import { TodayAttendanceComponent } from './components/today-attendance/today-attendance.component';
import { ReportsAttendanceComponent } from './components/reports-attendance/reports-attendance.component';
import { ScheduleAttendanceComponent } from './components/schedule-attendance/schedule-attendance.component';
import { LoginComponent } from './components/login/login.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { PayrollComponent } from './components/payroll/payroll.component';
import { ViewPayslipComponent } from './components/view-payslip/view-payslip.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'home', component: HomeComponent},
  {path: 'dashboard', component: DashboardComponent},
  {path: 'employees',
    children: [
      {path: 'list', component: EmployeeListComponent},
      {path: 'add', component: AddEmployeeComponent},
      {path: 'edit/:id', component: AddEmployeeComponent},
      {path: 'details/:id', component: EmployeeDetailsComponent}
    ]
  },
  {path: 'attendance',
    children: [
      {path: 'today', component: TodayAttendanceComponent},
      {path: 'reports', component: ReportsAttendanceComponent},
      {path: 'schedule', component: ScheduleAttendanceComponent}
    ]
  },
  {path: 'payroll',
    children: [
      {path: 'home', component: PayrollComponent},
      {path: 'view', component: ViewPayslipComponent}
    ]
  },
  {path: 'login', component: LoginComponent},
  {path: 'registration', component: RegistrationComponent},


  {path: '**', redirectTo: ''}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
