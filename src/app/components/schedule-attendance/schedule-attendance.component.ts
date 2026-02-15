import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-schedule-attendance',
  templateUrl: './schedule-attendance.component.html',
  styleUrls: ['./schedule-attendance.component.scss']
})
export class ScheduleAttendanceComponent implements OnInit{
activeView: string = 'weekly';
  searchTerm: string = '';
  selectedDepartment: string = '';
  selectedDate: Date = new Date();
  currentWeek: Date[] = [];

  // Schedule statistics
  scheduleStats = {
    totalSchedules: 15,
    regularEmployees: 89,
    shiftEmployees: 42,
    flexibleEmployees: 11
  };

  // Week days for weekly view
  weekDays: any[] = [];

  // Time slots for weekly view
  timeSlots: string[] = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', 
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', 
    '18:00', '19:00', '20:00'
  ];

  // Daily hours for daily view
  dailyHours: string[] = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', 
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', 
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ];

  // Sample schedules data
  schedules: any[] = [
    {
      id: 1,
      title: 'Regular Office Hours',
      type: 'regular',
      startTime: '09:00',
      endTime: '17:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      employees: ['Sarah Johnson', 'Michael Chen', 'Emily Davis'],
      departments: ['HR', 'Engineering', 'Marketing'],
      color: '#28a745'
    },
    {
      id: 2,
      title: 'Morning Shift',
      type: 'shift',
      startTime: '06:00',
      endTime: '14:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      employees: ['Robert Wilson', 'Jennifer Martinez'],
      departments: ['Sales', 'Design'],
      color: '#007bff'
    },
    {
      id: 3,
      title: 'Evening Shift',
      type: 'shift',
      startTime: '14:00',
      endTime: '22:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      employees: ['David Brown', 'Lisa Anderson'],
      departments: ['Engineering', 'Finance'],
      color: '#6f42c1'
    },
    {
      id: 4,
      title: 'Flexible Hours',
      type: 'flexible',
      startTime: '07:00',
      endTime: '19:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      employees: ['Kevin Taylor'],
      departments: ['Engineering'],
      color: '#fd7e14'
    }
  ];

  // Daily schedules for timeline view
  dailySchedules: any[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      department: 'HR',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      schedule: {
        title: 'Regular Hours',
        startTime: '09:00',
        endTime: '17:00',
        type: 'regular'
      }
    },
    {
      id: 2,
      name: 'Michael Chen',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      schedule: {
        title: 'Regular Hours',
        startTime: '09:00',
        endTime: '17:00',
        type: 'regular'
      }
    },
    {
      id: 3,
      name: 'Robert Wilson',
      department: 'Sales',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      schedule: {
        title: 'Morning Shift',
        startTime: '06:00',
        endTime: '14:00',
        type: 'shift'
      }
    },
    {
      id: 4,
      name: 'Jennifer Martinez',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      schedule: {
        title: 'Morning Shift',
        startTime: '06:00',
        endTime: '14:00',
        type: 'shift'
      }
    }
  ];

  // Templates
  templates: any[] = [
    {
      id: 1,
      name: 'Standard Office',
      description: 'Regular 9-5 schedule for office staff',
      icon: 'bi-building',
      employees: 45,
      departments: 4
    },
    {
      id: 2,
      name: 'Retail Shift',
      description: 'Two-shift system for retail operations',
      icon: 'bi-shop',
      employees: 28,
      departments: 2
    },
    {
      id: 3,
      name: 'Flexible Remote',
      description: 'Flexible hours for remote workers',
      icon: 'bi-laptop',
      employees: 15,
      departments: 3
    },
    {
      id: 4,
      name: '24/7 Operations',
      description: 'Three-shift system for continuous operations',
      icon: 'bi-clock',
      employees: 62,
      departments: 5
    }
  ];

  filteredSchedules: any[] = [];

  ngOnInit(): void {
    this.initializeWeek();
    this.filteredSchedules = [...this.schedules];
  }

  initializeWeek(): void {
    const today = new Date();
    const currentDay = today.getDay();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - currentDay + 1); // Start from Monday

    this.weekDays = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      this.weekDays.push({
        name: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: date.toISOString().split('T')[0],
        fullDate: date
      });
    }
  }

  setActiveView(view: string): void {
    this.activeView = view;
  }

  getCurrentPeriodLabel(): string {
    if (this.activeView === 'weekly') {
      const start = this.weekDays[0].fullDate;
      const end = this.weekDays[6].fullDate;
      return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
    } else {
      return this.selectedDate.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    }
  }

  previousPeriod(): void {
    if (this.activeView === 'weekly') {
      this.weekDays.forEach(day => {
        day.fullDate.setDate(day.fullDate.getDate() - 7);
        day.date = day.fullDate.toISOString().split('T')[0];
      });
    } else {
      this.selectedDate.setDate(this.selectedDate.getDate() - 1);
    }
  }

  nextPeriod(): void {
    if (this.activeView === 'weekly') {
      this.weekDays.forEach(day => {
        day.fullDate.setDate(day.fullDate.getDate() + 7);
        day.date = day.fullDate.toISOString().split('T')[0];
      });
    } else {
      this.selectedDate.setDate(this.selectedDate.getDate() + 1);
    }
  }

  filterSchedules(): void {
    this.filteredSchedules = this.schedules.filter(schedule => {
      const matchesSearch = !this.searchTerm || 
        schedule.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        schedule.employees.some((emp: string) => emp.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      const matchesDepartment = !this.selectedDepartment || 
        schedule.departments.includes(this.selectedDepartment);
      
      return matchesSearch && matchesDepartment;
    });
  }

  getSchedulesForDayAndTime(day: string, timeSlot: string): any[] {
    // Simplified logic - in real app, this would check actual schedule times
    const hour = parseInt(timeSlot.split(':')[0]);
    return this.schedules.filter(schedule => {
      const startHour = parseInt(schedule.startTime.split(':')[0]);
      const endHour = parseInt(schedule.endTime.split(':')[0]);
      return hour >= startHour && hour < endHour;
    }).slice(0, 2); // Limit to 2 for demo
  }

  getDailyStats(): any {
    const total = this.dailySchedules.length;
    const working = this.dailySchedules.filter(emp => emp.schedule).length;
    const off = total - working;
    
    return { total, working, off };
  }

  isEmployeeWorking(employee: any, hour: string): boolean {
    if (!employee.schedule) return false;
    
    const currentHour = parseInt(hour.split(':')[0]);
    const startHour = parseInt(employee.schedule.startTime.split(':')[0]);
    const endHour = parseInt(employee.schedule.endTime.split(':')[0]);
    
    return currentHour >= startHour && currentHour < endHour;
  }

  getSlotClass(employee: any, hour: string): string {
    if (!this.isEmployeeWorking(employee, hour)) return '';
    return employee.schedule.type;
  }

  getScheduleWidth(employee: any, hour: string): string {
    if (!employee.schedule) return '0%';
    
    const startHour = parseInt(employee.schedule.startTime.split(':')[0]);
    const endHour = parseInt(employee.schedule.endTime.split(':')[0]);
    const duration = endHour - startHour;
    
    return `${(100 / duration)}%`;
  }

  getScheduleOffset(employee: any, hour: string): string {
    if (!employee.schedule) return '0%';
    
    const currentHour = parseInt(hour.split(':')[0]);
    const startHour = parseInt(employee.schedule.startTime.split(':')[0]);
    
    if (currentHour === startHour) return '0%';
    return '0%';
  }

  getScheduleIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'regular': 'bi-clock',
      'shift': 'bi-arrow-left-right',
      'flexible': 'bi-laptop',
      'overtime': 'bi-alarm'
    };
    return icons[type] || 'bi-calendar';
  }

  createNewSchedule(): void {
    alert('Opening schedule creation form...');
  }

  editSchedule(schedule: any): void {
    alert(`Editing schedule: ${schedule.title}`);
  }

  viewScheduleDetails(schedule: any): void {
    alert(`Viewing details for: ${schedule.title}`);
  }

  duplicateSchedule(schedule: any): void {
    alert(`Duplicating schedule: ${schedule.title}`);
  }

  deleteSchedule(schedule: any): void {
    if (confirm(`Are you sure you want to delete "${schedule.title}"?`)) {
      alert(`Schedule "${schedule.title}" deleted`);
    }
  }

  editEmployeeSchedule(employee: any): void {
    alert(`Editing schedule for: ${employee.name}`);
  }

  exportSchedule(): void {
    alert('Exporting schedule data...');
  }

  applyTemplate(template?: any): void {
    const templateName = template ? template.name : 'selected template';
    alert(`Applying ${templateName}...`);
  }

  bulkEdit(): void {
    alert('Opening bulk edit mode...');
  }

  generateRoster(): void {
    alert('Generating employee roster...');
  }

  setHolidays(): void {
    alert('Opening holiday management...');
  }

  manageShifts(): void {
    alert('Opening shift management...');
  }

  scheduleReports(): void {
    alert('Generating schedule reports...');
  }

  createTemplate(): void {
    alert('Creating new schedule template...');
  }
}
