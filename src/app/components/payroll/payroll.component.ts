import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employeeModel';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-payroll',
  templateUrl: './payroll.component.html',
  styleUrls: ['./payroll.component.scss']
})
export class PayrollComponent implements OnInit {
  selectedPeriod: string = 'current';
  searchTerm: string = '';
  selectedDepartment: string = '';

  // Payroll statistics
  payrollStats = {
    // totalEmployees: 142,
    processedThisMonth: 128,
    // totalSalary: 0,
    avgSalary: 6936,
    pendingProcessing: 14,
    daysUntilDeadline: 3,
    completedThisMonth: 128,
    completionRate: 90
  };

  // Sample payroll data
  // employees: any[] = [
  //   {
  //     id: 1,
  //     name: 'Sarah Johnson',
  //     employeeId: 'EMP001',
  //     department: 'HR',
  //     image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  //     basicSalary: 6500.00,
  //     allowances: 1200.00,
  //     allowanceBreakdown: 'HRA: $800, Travel: $400',
  //     deductions: 850.50,
  //     deductionBreakdown: 'Tax: $650, Insurance: $200.50',
  //     netSalary: 6849.50,
  //     status: 'Processed'
  //   },
  //   {
  //     id: 2,
  //     name: 'Michael Chen',
  //     employeeId: 'EMP002',
  //     department: 'Engineering',
  //     image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  //     basicSalary: 8500.00,
  //     allowances: 1500.00,
  //     allowanceBreakdown: 'HRA: $1000, Bonus: $500',
  //     deductions: 1250.75,
  //     deductionBreakdown: 'Tax: $950, Insurance: $300.75',
  //     netSalary: 8749.25,
  //     status: 'Processed'
  //   },
  //   {
  //     id: 3,
  //     name: 'Emily Davis',
  //     employeeId: 'EMP003',
  //     department: 'Marketing',
  //     image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  //     basicSalary: 5500.00,
  //     allowances: 800.00,
  //     allowanceBreakdown: 'HRA: $600, Travel: $200',
  //     deductions: 650.25,
  //     deductionBreakdown: 'Tax: $500, Insurance: $150.25',
  //     netSalary: 5649.75,
  //     status: 'Pending'
  //   },
  //   {
  //     id: 4,
  //     name: 'Robert Wilson',
  //     employeeId: 'EMP004',
  //     department: 'Sales',
  //     image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  //     basicSalary: 6000.00,
  //     allowances: 2000.00,
  //     allowanceBreakdown: 'HRA: $800, Commission: $1200',
  //     deductions: 950.00,
  //     deductionBreakdown: 'Tax: $700, Insurance: $250',
  //     netSalary: 7050.00,
  //     status: 'Processed'
  //   },
  //   {
  //     id: 5,
  //     name: 'Jennifer Martinez',
  //     employeeId: 'EMP005',
  //     department: 'Design',
  //     image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
  //     basicSalary: 5800.00,
  //     allowances: 900.00,
  //     allowanceBreakdown: 'HRA: $700, Travel: $200',
  //     deductions: 720.50,
  //     deductionBreakdown: 'Tax: $550, Insurance: $170.50',
  //     netSalary: 5979.50,
  //     status: 'Pending'
  //   },
  //   {
  //     id: 6,
  //     name: 'David Brown',
  //     employeeId: 'EMP006',
  //     department: 'Finance',
  //     image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
  //     basicSalary: 7200.00,
  //     allowances: 1100.00,
  //     allowanceBreakdown: 'HRA: $800, Travel: $300',
  //     deductions: 980.25,
  //     deductionBreakdown: 'Tax: $750, Insurance: $230.25',
  //     netSalary: 7319.75,
  //     status: 'Processed'
  //   }
  // ];

  employees: Employee[] = [];
  filteredEmployees: any[] = [];
  constructor(private router: Router, private employeeService: EmployeeService) { }
  // Salary structure
  salaryStructure = {
    basic: {
      min: 4000,
      max: 12000,
      average: 6936
    },
    allowances: [
      { name: 'House Rent Allowance', amount: '10-15% of Basic' },
      { name: 'Travel Allowance', amount: 'Fixed $200-500' },
      { name: 'Medical Allowance', amount: 'Fixed $150' },
      { name: 'Bonus', amount: 'Performance Based' }
    ],
    deductions: [
      { name: 'Income Tax', amount: 'As per slab' },
      { name: 'Provident Fund', amount: '12% of Basic' },
      { name: 'Health Insurance', amount: 'Fixed $150-300' },
      { name: 'Professional Tax', amount: 'Fixed $200' }
    ],
    taxBrackets: [
      { min: 0, max: 10000, rate: 10 },
      { min: 10001, max: 25000, rate: 15 },
      { min: 25001, max: 50000, rate: 20 },
      { min: 50001, max: 0, rate: 25 }
    ]
  };

  // Recent activity
  recentActivity = [
    {
      type: 'processed',
      title: 'Payroll Processed',
      details: 'March payroll for 128 employees',
      time: '2 hours ago',
      amount: 985000
    },
    {
      type: 'updated',
      title: 'Salary Updated',
      details: 'Michael Chen - Engineering',
      time: '5 hours ago',
      amount: 8500
    },
    {
      type: 'deduction',
      title: 'Deduction Added',
      details: 'Health insurance premium updated',
      time: '1 day ago'
    },
    {
      type: 'payslip',
      title: 'Payslip Generated',
      details: 'Batch payslip generation',
      time: '2 days ago'
    },
    {
      type: 'processed',
      title: 'Payroll Run Completed',
      details: 'February payroll finalized',
      time: '1 week ago',
      amount: 978500
    }
  ];

  totalSalary: number = 0;

  ngOnInit(): void {
    // this.filteredEmployees = [...this.employees];
    this.loadEmployee();
    // this.calculatePayrollStats();
  }

  loadPayrollData(): void {
    console.log('Loading payroll data for period:', this.selectedPeriod);
    // In real app, this would fetch data from API
  }
  loadEmployee() {
    this.employeeService.getAll().subscribe((value) => {
      this.employees = value;
      this.filterEmployees();
      this.calculateFullPayroll();
      this.calculatePayrollStats();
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

  calculatePayrollStats(): void {
    // Calculate statistics based on employee data
    // const totalSalary = this.employees.reduce((sum, emp) => sum + emp.netSalary, 0);
    // const processedCount = this.employees.filter(emp => emp.status === 'Processed').length;

    // this.payrollStats.totalSalary = totalSalary;
    // this.payrollStats.processedThisMonth = processedCount;
    // this.payrollStats.avgSalary = Math.round(totalSalary / this.employees.length);
    // this.payrollStats.pendingProcessing = this.employees.length - processedCount;
    // this.payrollStats.completionRate = Math.round((processedCount / this.employees.length) * 100);



    if (!this.employees || this.employees.length === 0) {
      return;
    }

    // Total salary (using your salary field)
    const Salary = this.employees.reduce((sum, emp) =>
      sum + (emp.salary || 0), 0
    );

    // Processed employees (you only have Active / Inactive)
    const processedCount = this.employees.filter(emp =>
      emp.status && emp.status.toLowerCase() === 'active'
    ).length;

    const totalEmployees = this.employees.length;

    this.totalSalary = Salary;
    this.payrollStats.processedThisMonth = processedCount;
    this.payrollStats.avgSalary = Math.round(Salary / totalEmployees);
    this.payrollStats.pendingProcessing = totalEmployees - processedCount;
    this.payrollStats.completedThisMonth = processedCount;

    this.payrollStats.completionRate = Math.round(
      (processedCount / totalEmployees) * 100
    );
  }

  processPayroll(): void {
    alert('Initiating payroll processing...');
    // In real app, this would trigger payroll processing
  }

  runPayroll(): void {
    if (confirm('Are you sure you want to run payroll for the selected period?')) {
      alert('Payroll run started...');
      // In real app, this would execute payroll run
    }
  }

  viewPayslip(employee: any): void {
    if (employee.status === 'Processed') {
      alert(`Viewing payslip for ${employee.name}`);
      // In real app, this would open payslip modal or page
    }
  }

  downloadPayslip(employee: any): void {
    if (employee.status === 'Processed') {
      alert(`Downloading payslip for ${employee.name}`);
      // In real app, this would generate and download PDF
    }
  }

  editSalary(employee: any): void {
    alert(`Editing salary for ${employee.name}`);
    // In real app, this would open salary edit form
  }

  calculateSalary(employee: any): void {
    alert(`Calculating salary for ${employee.name}`);
    // In real app, this would open salary calculator
  }

  viewHistory(employee: any): void {
    alert(`Viewing payroll history for ${employee.name}`);
    // In real app, this would show payroll history
  }

  exportPayroll(): void {
    alert('Exporting payroll data...');
    // In real app, this would generate export file
  }

  generateReports(): void {
    alert('Generating payroll reports...');
  }

  manageDeductions(): void {
    alert('Opening deduction management...');
  }

  bulkSalaryUpdate(): void {
    alert('Opening bulk salary update...');
  }

  manageAllowances(): void {
    alert('Opening allowance management...');
  }

  manageTaxSettings(): void {
    alert('Opening tax settings...');
  }

  generatePayslips(): void {
    alert('Generating all payslips...');
  }

  payrollHistory(): void {
    alert('Opening payroll history...');
  }

  salaryReports(): void {
    alert('Generating salary reports...');
  }

  editSalaryStructure(): void {
    alert('Editing salary structure...');
  }

  viewAllActivity(): void {
    alert('Viewing all activity...');
  }

  getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'processed': 'bi-check-circle',
      'updated': 'bi-pencil',
      'deduction': 'bi-receipt',
      'payslip': 'bi-file-earmark-text'
    };
    return icons[type] || 'bi-info-circle';
  }










  getPayrollDetails(emp: any) {
    const salary = emp.salary;

    const allowanceRules: any = {
      Engineering: { house: 0.40, medical: 0.10, transport: 0.05, bonus: 0.05 },
      HR: { house: 0.35, medical: 0.08, transport: 0.05, bonus: 0.05 },
      Sales: { house: 0.30, medical: 0.08, transport: 0.10, bonus: 0.10 },
      Finance: { house: 0.40, medical: 0.10, transport: 0.05, bonus: 0.07 },
      Design: { house: 0.30, medical: 0.10, transport: 0.05, bonus: 0.05 },
      Marketing: { house: 0.25, medical: 0.08, transport: 0.05, bonus: 0.05 }
    };

    const rules = allowanceRules[emp.department];

    const allowances = {
      houseRent: salary * rules.house,
      medical: salary * rules.medical,
      transport: salary * rules.transport,
      bonus: salary * rules.bonus,
    };

    const deductions = {
      tax: salary * 0.05,
      providentFund: salary * 0.10,
      other: salary * 0.02
    };

    const totalAllowances = Object.values(allowances).reduce((a: number, b: number) => a + b, 0);
    const totalDeductions = Object.values(deductions).reduce((a: number, b: number) => a + b, 0);

    const netSalary = (salary + totalAllowances) - totalDeductions;

    return {
      ...emp,
      allowances,
      deductions,
      totalAllowances,
      totalDeductions,
      netSalary
    };
  }
calculateFullPayroll() {
  this.processedEmployees = this.employees.map(emp => this.getPayrollDetails(emp));
}

processedEmployees: any[] = [];
  

}
