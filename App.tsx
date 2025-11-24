
import React, { useState, useEffect, createContext } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { ToastContainer } from './components/Toast';
import { AppContextType, Student, ClassGroup, ToastMessage } from './types';
import { initialStudents, initialClasses } from './services/mockData';
import { sendToGoogleSheet } from './services/googleSheets';

// Pages
import Dashboard from './pages/Dashboard';
import PBDInput from './pages/PBDInput';
import ClassManager from './pages/ClassManager';
import Settings from './pages/Settings';

export const AppContext = createContext<AppContextType>({} as AppContextType);

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-[1600px] w-full mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pbd-input" element={<PBDInput />} />
            <Route path="/classes" element={<ClassManager />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  // State
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [classes, setClasses] = useState<ClassGroup[]>(initialClasses);
  const [schoolName, setSchoolName] = useState("SMK Sura");
  const [tagline, setTagline] = useState("Semesra");
  const [googleSheetsUrl, setGoogleSheetsUrl] = useState(localStorage.getItem('googleSheetsUrl') || '');
  const [dashboardFilter, setDashboardFilter] = useState({ tingkatan: 'All', kelas: 'All' });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist settings
  useEffect(() => {
    localStorage.setItem('googleSheetsUrl', googleSheetsUrl);
  }, [googleSheetsUrl]);

  // Actions
  const addStudent = (student: Student) => {
    setStudents(prev => [...prev, student]);
  };

  const updateStudentPBD = (id: string, tp: number, notes: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, tpLevel: tp, notes } : s));
  };

  const updateStudentDetails = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const updateDashboardFilter = (tingkatan: string, kelas: string) => {
    setDashboardFilter({ tingkatan, kelas });
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const syncToCloud = async (data: any[]) => {
    if (!googleSheetsUrl) return false;
    return await sendToGoogleSheet(googleSheetsUrl, data);
  };

  return (
    <AppContext.Provider value={{
      students,
      classes,
      schoolName,
      tagline,
      googleSheetsUrl,
      dashboardFilter,
      setSchoolName,
      setTagline,
      setGoogleSheetsUrl,
      addStudent,
      updateStudentPBD,
      updateStudentDetails,
      deleteStudent,
      updateDashboardFilter,
      showToast,
      syncToCloud
    }}>
      <Router>
        <Layout />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </Router>
    </AppContext.Provider>
  );
};

export default App;