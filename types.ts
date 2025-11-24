
export enum Tingkatan {
  T1 = "Tingkatan 1",
  T2 = "Tingkatan 2",
  T3 = "Tingkatan 3",
  T4 = "Tingkatan 4",
  T5 = "Tingkatan 5",
  PPKI = "PPKI"
}

export const ClassNamesLower = ["Soleh", "Usaha", "Reda", "Amanah"];
export const ClassNamesUpper = ["Soleh", "Usaha", "Reda", "Amanah", "Ikhlas"];

export interface Student {
  id: string;
  name: string;
  mykad: string;
  tingkatan: Tingkatan;
  kelas: string;
  tpLevel: number; // 1-6
  notes?: string;
}

export interface ClassGroup {
  id: string;
  tingkatan: Tingkatan;
  name: string;
  totalStudents: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface AppState {
  students: Student[];
  classes: ClassGroup[];
  schoolName: string;
  tagline: string;
  googleSheetsUrl: string;
  dashboardFilter: {
    tingkatan: string; // "All" or Tingkatan value
    kelas: string;    // "All" or Class Name
  };
}

export interface AppContextType extends AppState {
  setSchoolName: (name: string) => void;
  setTagline: (tag: string) => void;
  setGoogleSheetsUrl: (url: string) => void;
  addStudent: (student: Student) => void;
  updateStudentPBD: (id: string, tp: number, notes: string) => void;
  updateStudentDetails: (student: Student) => void;
  deleteStudent: (id: string) => void;
  updateDashboardFilter: (tingkatan: string, kelas: string) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  syncToCloud: (data: any[]) => Promise<boolean>;
}
