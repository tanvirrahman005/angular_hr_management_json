export interface Employee {
    id?: number;                 // Optional – backend-generated ID
  image: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;         // Using string because form input returns string (YYYY-MM-DD)
  location: string;

  designation: string;
  department: string;
  joiningDate: string;         // string for same reason
//   employeeId?: string;
  status: 'Active' | 'Inactive' | 'Probation';

  salary?: number;

  emergencyContact?: string;
  emergencyPhone?: string;
  workType?: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Hybrid';
  reportingManager?: string;

  notes?: string;
}