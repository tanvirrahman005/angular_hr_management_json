import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-view-payslip',
  templateUrl: './view-payslip.component.html',
  styleUrls: ['./view-payslip.component.scss']
})
export class ViewPayslipComponent implements OnInit{
payslipId: string = '';
  
  payslip: any = {
    payslipId: 'PSL-2024-03-001',
    payPeriod: 'March 1 - March 31, 2024',
    paymentDate: 'April 5, 2024',
    employee: {
      name: 'Sarah Johnson',
      employeeId: 'EMP001',
      designation: 'Senior HR Manager',
      department: 'Human Resources',
      joiningDate: 'March 15, 2020',
      workType: 'Full-time',
      bankName: 'City National Bank',
      accountNumber: 'XXXX-XXXX-1234',
      paymentMethod: 'Direct Deposit'
    },
    earnings: [
      { description: 'Basic Salary', amount: 6500.00 },
      { description: 'House Rent Allowance', amount: 800.00 },
      { description: 'Travel Allowance', amount: 400.00 },
      { description: 'Medical Allowance', amount: 150.00 },
      { description: 'Performance Bonus', amount: 500.00 },
      { description: 'Overtime Pay', amount: 250.00 }
    ],
    deductions: [
      { description: 'Federal Income Tax', amount: 650.00 },
      { description: 'State Income Tax', amount: 150.00 },
      { description: 'Social Security', amount: 403.00 },
      { description: 'Medicare', amount: 94.25 },
      { description: 'Health Insurance', amount: 200.50 },
      { description: 'Retirement Plan', amount: 325.00 }
    ],
    totalEarnings: 8600.00,
    totalDeductions: 1822.75,
    netSalary: 6777.25,
    amountInWords: 'Six Thousand Seven Hundred Seventy-Seven Dollars and Twenty-Five Cents',
    attendance: {
      workingDays: 22,
      presentDays: 21,
      leavesTaken: 1,
      overtimeHours: 8,
      lateArrivals: 2,
      absentDays: 0
    },
    taxInfo: {
      taxableIncome: 8600.00,
      taxDeducted: 800.00,
      taxYear: '2024',
      taxId: 'TXN-987654321'
    }
  };

  previousPayslips: any[] = [
    {
      id: 'PSL-2024-02-001',
      payPeriod: 'February 1 - February 29, 2024',
      paymentDate: 'March 5, 2024',
      netSalary: 6750.00
    },
    {
      id: 'PSL-2024-01-001',
      payPeriod: 'January 1 - January 31, 2024',
      paymentDate: 'February 5, 2024',
      netSalary: 6725.50
    },
    {
      id: 'PSL-2023-12-001',
      payPeriod: 'December 1 - December 31, 2023',
      paymentDate: 'January 5, 2024',
      netSalary: 6700.00
    },
    {
      id: 'PSL-2023-11-001',
      payPeriod: 'November 1 - November 30, 2023',
      paymentDate: 'December 5, 2023',
      netSalary: 6680.25
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.payslipId = this.route.snapshot.paramMap.get('id') || '';
    this.loadPayslipData();
  }

  loadPayslipData(): void {
    // In real app, this would fetch payslip data from API based on ID
    console.log('Loading payslip data for ID:', this.payslipId);
  }

  printPayslip(): void {
    const payslipContent = document.getElementById('payslip-content');
    if (payslipContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Payslip - ${this.payslip.employee.name}</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
                .payslip-document { max-width: 800px; margin: 0 auto; }
                .payslip-header { display: flex; justify-content: space-between; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
                .company-info h2 { margin: 0 0 10px 0; color: #2c3e50; }
                .document-title { font-size: 24px; font-weight: bold; margin: 0; }
                .section-header { background: #f8f9fa; padding: 10px; margin: 20px 0 10px 0; border-left: 4px solid #28a745; }
                .breakdown-item { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #eee; }
                .positive { color: #28a745; }
                .negative { color: #dc3545; }
                .net-salary-card { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; }
                .net-value { font-size: 24px; font-weight: bold; color: #28a745; }
                @media print {
                  body { margin: 0; }
                  .no-print { display: none; }
                }
              </style>
            </head>
            <body>
              ${payslipContent.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  }

  downloadPayslip(): void {
    alert('Downloading payslip as PDF...');
    // In real app, this would generate and download PDF
  }

  emailPayslip(): void {
    alert(`Sending payslip to ${this.payslip.employee.name}'s email...`);
    // In real app, this would trigger email sending
  }

  saveForRecords(): void {
    alert('Saving payslip to employee records...');
    // In real app, this would save to database
  }

  viewHistory(): void {
    this.router.navigate(['/payroll/history']);
  }

  generateReport(): void {
    alert('Generating payroll report...');
  }

  viewPayslip(id: string): void {
    this.router.navigate(['/payslip', id]);
  }

  downloadPayslipHistory(id: string): void {
    alert(`Downloading payslip ${id}...`);
  }
}
