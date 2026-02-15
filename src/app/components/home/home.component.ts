import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employeeModel';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit{

  employees: Employee[] = [];

  constructor(private router: Router, private employeeService: EmployeeService){}

   ngOnInit(): void {
    this.loadEmployee();    
  }
    loadEmployee(){
    this.employeeService.getAll().subscribe((value) => {
      this.employees = value;
    });
  }
}
