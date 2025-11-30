export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  studentNumber: string;
}

export interface Professor {
  id: number;
  firstName: string;
  lastName: string;
  department: string;
  coursesids: number[];
}

export interface Course {
  id: number;
  code: string;
  title: string;
  credits: number;
}

export interface Enrollment {
    id: number;
    studentid: number;
    professorid: number;
    courseid: number;
    grades: number[];
    
}

