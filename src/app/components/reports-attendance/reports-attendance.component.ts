import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reports-attendance',
  templateUrl: './reports-attendance.component.html',
  styleUrls: ['./reports-attendance.component.scss']
})
export class ReportsAttendanceComponent implements OnInit{
  filters = {
    reportType: 'daily',
    startDate: '',
    endDate: '',
    department: '',
    employeeId: ''
  };

  activeReportTab: string = 'summary';
  trendPeriod: string = 'week';

  // Sample data
  employees = [
    { id: 1, name: 'Sarah Johnson', employeeId: 'EMP001', department: 'HR' },
    { id: 2, name: 'Michael Chen', employeeId: 'EMP002', department: 'Engineering' },
    { id: 3, name: 'Emily Davis', employeeId: 'EMP003', department: 'Marketing' },
    { id: 4, name: 'Robert Wilson', employeeId: 'EMP004', department: 'Sales' },
    { id: 5, name: 'Jennifer Martinez', employeeId: 'EMP005', department: 'Design' }
  ];

  summaryStats = {
    totalEmployees: 142,
    attendanceRate: 94,
    presentDays: 2650,
    absentDays: 156,
    absentRate: 6,
    avgWorkingHours: 7.8,
    overtimeHours: 245,
    lateArrivals: 89,
    trend: 2.5
  };

  attendanceTrend = [
    { date: 'Mon', present: 135, absent: 7, presentPercent: 95, absentPercent: 5 },
    { date: 'Tue', present: 138, absent: 4, presentPercent: 97, absentPercent: 3 },
    { date: 'Wed', present: 132, absent: 10, presentPercent: 93, absentPercent: 7 },
    { date: 'Thu', present: 140, absent: 2, presentPercent: 98, absentPercent: 2 },
    { date: 'Fri', present: 136, absent: 6, presentPercent: 96, absentPercent: 4 },
    { date: 'Sat', present: 45, absent: 5, presentPercent: 90, absentPercent: 10 },
    { date: 'Sun', present: 22, absent: 3, presentPercent: 88, absentPercent: 12 }
  ];

  departmentStats = [
    { name: 'Engineering', attendanceRate: 96, present: 48, total: 50 },
    { name: 'Sales', attendanceRate: 92, present: 23, total: 25 },
    { name: 'Marketing', attendanceRate: 88, present: 22, total: 25 },
    { name: 'HR', attendanceRate: 98, present: 20, total: 20 },
    { name: 'Finance', attendanceRate: 94, present: 16, total: 17 },
    { name: 'Design', attendanceRate: 90, present: 18, total: 20 }
  ];

  detailedReport = [
    {
      name: 'Sarah Johnson',
      employeeId: 'EMP001',
      department: 'HR',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      totalDays: 22,
      present: 22,
      absent: 0,
      late: 1,
      halfDays: 0,
      attendanceRate: 100,
      avgHours: 8.2
    },
    {
      name: 'Michael Chen',
      employeeId: 'EMP002',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      totalDays: 22,
      present: 21,
      absent: 1,
      late: 3,
      halfDays: 0,
      attendanceRate: 95,
      avgHours: 8.5
    },
    {
      name: 'Emily Davis',
      employeeId: 'EMP003',
      department: 'Marketing',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      totalDays: 22,
      present: 20,
      absent: 2,
      late: 2,
      halfDays: 1,
      attendanceRate: 91,
      avgHours: 7.8
    },
    {
      name: 'Robert Wilson',
      employeeId: 'EMP004',
      department: 'Sales',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      totalDays: 22,
      present: 19,
      absent: 3,
      late: 5,
      halfDays: 0,
      attendanceRate: 86,
      avgHours: 8.1
    },
    {
      name: 'Jennifer Martinez',
      employeeId: 'EMP005',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      totalDays: 22,
      present: 21,
      absent: 1,
      late: 0,
      halfDays: 0,
      attendanceRate: 95,
      avgHours: 7.9
    }
  ];

  exceptions = [
    {
      type: 'late',
      employeeName: 'Robert Wilson',
      department: 'Sales',
      details: 'Arrived 45 minutes late',
      date: '2024-03-15'
    },
    {
      type: 'absent',
      employeeName: 'Emily Davis',
      department: 'Marketing',
      details: 'Unexpected absence without notice',
      date: '2024-03-14'
    },
    {
      type: 'early',
      employeeName: 'Michael Chen',
      department: 'Engineering',
      details: 'Left 2 hours early',
      date: '2024-03-13'
    },
    {
      type: 'overtime',
      employeeName: 'Sarah Johnson',
      department: 'HR',
      details: 'Worked 4 hours overtime',
      date: '2024-03-12'
    }
  ];

  ngOnInit(): void {
    this.setDefaultDates();
  }

  setDefaultDates(): void {
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(today.getDate() - 7);
    
    this.filters.startDate = lastWeek.toISOString().split('T')[0];
    this.filters.endDate = today.toISOString().split('T')[0];
  }

  onReportTypeChange(): void {
    // Reset other filters when report type changes
    if (this.filters.reportType === 'employee') {
      this.filters.department = '';
    }
  }

  applyFilters(): void {
    console.log('Applying filters:', this.filters);
    // In real app, this would call a service to fetch filtered data
    this.updateReportData();
  }

  resetFilters(): void {
    this.filters = {
      reportType: 'daily',
      startDate: this.filters.startDate,
      endDate: this.filters.endDate,
      department: '',
      employeeId: ''
    };
  }

  updateReportData(): void {
    // Simulate data update based on filters
    console.log('Updating report data with filters:', this.filters);
  }

  updateCharts(): void {
    console.log('Updating charts for period:', this.trendPeriod);
  }

  getAveragePresent(): number {
    const avg = this.attendanceTrend.reduce((sum, day) => sum + day.presentPercent, 0) / this.attendanceTrend.length;
    return Math.round(avg);
  }

  getAverageAbsent(): number {
    const avg = this.attendanceTrend.reduce((sum, day) => sum + day.absentPercent, 0) / this.attendanceTrend.length;
    return Math.round(avg);
  }

  getProgressClass(rate: number): string {
    if (rate >= 95) return 'excellent';
    if (rate >= 90) return 'good';
    if (rate >= 85) return 'average';
    return 'poor';
  }

  getTopDepartment(): string {
    const topDept = this.departmentStats.reduce((prev, current) => 
      (prev.attendanceRate > current.attendanceRate) ? prev : current
    );
    return topDept.name;
  }

  getMostPunctualEmployee(): string {
    const punctual = this.detailedReport.reduce((prev, current) => 
      (prev.attendanceRate > current.attendanceRate) ? prev : current
    );
    return punctual.name;
  }

  getExceptionIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'late': 'bi-clock-history',
      'absent': 'bi-x-circle',
      'early': 'bi-box-arrow-right',
      'overtime': 'bi-alarm'
    };
    return icons[type] || 'bi-exclamation-circle';
  }

  generateReport(): void {
    alert('Generating comprehensive attendance report...');
  }

  exportPDF(): void {
    alert('Exporting PDF report...');
  }

  exportExcel(): void {
    alert('Exporting Excel sheet...');
  }

  exportCSV(): void {
    alert('Exporting CSV data...');
  }

  // Helper for template
  Math = Math;
}
