import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employeeModel';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-today-attendance',
  templateUrl: './today-attendance.component.html',
  styleUrls: ['./today-attendance.component.scss']
})
export class TodayAttendanceComponent {
  employees: Employee[] = [];
  todayDate: Date = new Date();
  currentTime: string = '';
  searchTerm: string = '';
  selectedDepartment: string = '';

  // Sample attendance data
  // employees: any[] = [
  //   {
  //     id: 1,
  //     name: 'Sarah Johnson',
  //     employeeId: 'EMP001',
  //     department: 'HR',
  //     designation: 'HR Manager',
  //     image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Present',
  //     checkInTime: '08:45 AM',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 2,
  //     name: 'Michael Chen',
  //     employeeId: 'EMP002',
  //     department: 'Engineering',
  //     designation: 'Lead Developer',
  //     image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Late',
  //     checkInTime: '09:35 AM',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 3,
  //     name: 'Emily Davis',
  //     employeeId: 'EMP003',
  //     department: 'Marketing',
  //     designation: 'Marketing Specialist',
  //     image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Present',
  //     checkInTime: '08:55 AM',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 4,
  //     name: 'Robert Wilson',
  //     employeeId: 'EMP004',
  //     department: 'Sales',
  //     designation: 'Sales Director',
  //     image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Absent',
  //     checkInTime: '',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 5,
  //     name: 'Jennifer Martinez',
  //     employeeId: 'EMP005',
  //     department: 'Design',
  //     designation: 'UX Designer',
  //     image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Present',
  //     checkInTime: '08:30 AM',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 6,
  //     name: 'David Brown',
  //     employeeId: 'EMP006',
  //     department: 'Finance',
  //     designation: 'Financial Analyst',
  //     image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Half-day',
  //     checkInTime: '08:40 AM',
  //     checkOutTime: '12:30 PM',
  //     workingHours: '3h 50m',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 7,
  //     name: 'Lisa Anderson',
  //     employeeId: 'EMP007',
  //     department: 'Engineering',
  //     designation: 'Software Developer',
  //     image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Present',
  //     checkInTime: '08:50 AM',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: false
  //   },
  //   {
  //     id: 8,
  //     name: 'Kevin Taylor',
  //     employeeId: 'EMP008',
  //     department: 'Engineering',
  //     designation: 'Product Manager',
  //     image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
  //     attendanceStatus: 'Present',
  //     checkInTime: '09:00 AM',
  //     checkOutTime: '',
  //     workingHours: '',
  //     isOnLeave: true
  //   }
  // ];

  filteredEmployees: any[] = [];

  // Statistics
  totalEmployees: number = 0;
  presentCount: number = 0;
  absentCount: number = 0;
  lateCount: number = 0;
  onLeaveCount: number = 0;
  earlyCount: number = 2;
  overtimeCount: number = 1;
  remoteCount: number = 3;
  attendanceRate: number = 0;

  constructor(private router: Router, private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployee();
    this.updateTime();
    setInterval(() => {
      this.updateTime();
    }, 60000); // Update every minute

    // this.filteredEmployees = [...this.employees];

    // this.calculateStatistics();
  }

  loadEmployee() {
    this.employeeService.getAll().subscribe((value) => {
      this.employees = value;
      this.filterEmployees();
    });
  }

  updateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  }

  filterEmployees(): void {
    this.filteredEmployees = this.employees.filter(employee => {
      const matchesSearch = !this.searchTerm || 
        employee.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesDepartment = !this.selectedDepartment || 
        employee.department === this.selectedDepartment;
      
      return matchesSearch && matchesDepartment;
    });
  }

  // calculateStatistics(): void {
  //   this.totalEmployees = this.employees.length;
  //   this.presentCount = this.employees.filter(e => 
  //     e.attendanceStatus === 'Present' || e.attendanceStatus === 'Late' || e.attendanceStatus === 'Half-day'
  //   ).length;
  //   this.absentCount = this.employees.filter(e => e.attendanceStatus === 'Absent').length;
  //   this.lateCount = this.employees.filter(e => e.attendanceStatus === 'Late').length;
  //   this.onLeaveCount = this.employees.filter(e => e.isOnLeave).length;
    
  //   // Calculate attendance rate
  //   this.attendanceRate = Math.round((this.presentCount / this.totalEmployees) * 100);
  // }

  onStatusChange(employee: any): void {
    if (employee.attendanceStatus === 'Absent') {
      employee.checkInTime = '';
      employee.checkOutTime = '';
      employee.workingHours = '';
    }
    // this.calculateStatistics();
  }

  markCheckIn(employee: any): void {
    const now = new Date();
    employee.checkInTime = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
    
    // Auto-set status to Present if not set
    if (!employee.attendanceStatus || employee.attendanceStatus === 'Absent') {
      employee.attendanceStatus = 'Present';
    }
    
    // this.calculateStatistics();
  }

  markCheckOut(employee: any): void {
    const now = new Date();
    employee.checkOutTime = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
    
    // Calculate working hours (simplified)
    if (employee.checkInTime) {
      const checkIn = new Date(`2000-01-01 ${employee.checkInTime}`);
      const checkOut = new Date(`2000-01-01 ${employee.checkOutTime}`);
      const diff = checkOut.getTime() - checkIn.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      employee.workingHours = `${hours}h ${minutes}m`;
    }
    
    // this.calculateStatistics();
  }

  // markAllPresent(): void {
  //   if (confirm('Mark all employees as present?')) {
  //     this.employees.forEach(employee => {
  //       if (!employee.isOnLeave) {
  //         employee.attendanceStatus = 'Present';
  //         if (!employee.checkInTime) {
  //           this.markCheckIn(employee);
  //         }
  //       }
  //     });
  //     this.calculateStatistics();
  //   }
  // }

  saveAttendance(): void {
    // In real app, this would save to backend
    console.log('Saving attendance data:', this.employees);
    alert('Attendance data saved successfully!');
  }

  exportAttendance(): void {
    // In real app, this would generate and download a report
    alert('Exporting attendance data...');
  }

  viewEmployeeDetails(employee: any): void {
    this.router.navigate(['/employees', employee.id]);
  }
}
