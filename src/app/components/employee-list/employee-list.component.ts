import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employeeModel';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit{
  searchTerm: string = '';
  selectedDepartment: string = '';
  sortBy: string = 'name';

  employees: Employee[] = [];

  constructor(private router: Router, private employeeService: EmployeeService){}


  filteredEmployees: any[] = [];

  ngOnInit(): void {
    this.loadEmployee();
    
    // this.filteredEmployees = [...this.employees];
    
  }

  loadEmployee(){
    this.employeeService.getAll().subscribe((value) => {
      this.employees = value;
      this.filterEmployees();
    });
  }

  deleteEmployee(arg0: any){
    this.employeeService.delete(arg0).subscribe(() => {this.loadEmployee()});
    this.clearFilters();
  }

  filterEmployees() {
    this.filteredEmployees = this.employees.filter(employee => {
      const matchesSearch = !this.searchTerm || 
        employee.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        employee.designation.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesDepartment = !this.selectedDepartment || 
        employee.department === this.selectedDepartment;
      
      return matchesSearch && matchesDepartment;
    });

    this.sortEmployees();
  }

  sortEmployees() {
    this.filteredEmployees.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'joiningDate':
          return new Date(b.joiningDate).getTime() - new Date(a.joiningDate).getTime();
        case 'designation':
          return a.designation.localeCompare(b.designation);
        default:
          return 0;
      }
    });
  }

  clearSearch() {
    this.searchTerm = '';
    this.filterEmployees();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedDepartment = '';
    this.sortBy = 'name';
    this.filterEmployees();
  }
}
