import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employeeModel';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoginShareService } from 'src/app/services/login-share.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  message!: string[];
  employees: Employee[] = [];

  constructor(private loginShare: LoginShareService, private router: Router, private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.loginShare.loadFromStorage();
    this.loginShare.currentMessage.subscribe(msg => this.message = msg);
    this.loadEmployee();
  }


  loadEmployee() {
    this.employeeService.getAll().subscribe((value) => {
      this.employees = value;
    });
  }

}
