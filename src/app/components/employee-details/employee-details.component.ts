import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from 'src/app/models/employeeModel';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.scss']
})
export class EmployeeDetailsComponent {
  id: any = null;
  employee!: Employee | undefined;
  activeTab: string = 'personal';
  documents: any[] = [];


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    // In real app, you would fetch employee data based on ID from route params
    this.id = this.route.snapshot.paramMap.get('id');
    if(this.id){
      this.employeeService.getById(this.id).subscribe((value) => {
        this.employee = value;
      });
    }
    // this.loadEmployeeData(employeeId);
    this.loadDocuments();
  }

  loadEmployeeData(employeeId: string | null): void {
    // For demo purposes, using sample data
    // In real app, you would call a service to get employee by ID
    // this.employee = this.sampleEmployee;
  }

  loadDocuments(): void {
    // Sample documents data
    this.documents = [
      {
        id: 1,
        name: 'Employment_Contract.pdf',
        type: 'Contract',
        uploadDate: '2 days ago'
      },
      {
        id: 2,
        name: 'ID_Proof.jpg',
        type: 'Identification',
        uploadDate: '1 week ago'
      },
      {
        id: 3,
        name: 'Resume_Sarah_Johnson.pdf',
        type: 'Resume',
        uploadDate: '2 weeks ago'
      }
    ];
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  getTenure(): string {
    if (!this.employee?.joiningDate) return 'N/A';
    
    const joinDate = new Date(this.employee.joiningDate);
    const today = new Date();
    const years = today.getFullYear() - joinDate.getFullYear();
    const months = today.getMonth() - joinDate.getMonth();
    
    let tenure = '';
    if (years > 0) {
      tenure += `${years} year${years > 1 ? 's' : ''}`;
    }
    if (months > 0) {
      if (tenure) tenure += ', ';
      tenure += `${months} month${months > 1 ? 's' : ''}`;
    }
    
    return tenure || 'Less than a month';
  }

  // editEmployee(): void {
  //   this.router.navigate(['/employees/edit', this.employee.id]);
  // }

  // sendMessage(): void {
  //   alert(`Opening message composer for ${this.employee.name}`);
  //   // Implement message functionality
  // }

  // viewAttendance(): void {
  //   alert(`Showing attendance records for ${this.employee.name}`);
  //   // Navigate to attendance page
  // }

  // manageLeaves(): void {
  //   alert(`Managing leaves for ${this.employee.name}`);
  //   // Navigate to leave management page
  // }

  // generateReport(): void {
  //   alert(`Generating report for ${this.employee.name}`);
  //   // Implement report generation
  // }
}
