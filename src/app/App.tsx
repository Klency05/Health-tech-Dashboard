import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { ASHADashboard } from "./components/ASHADashboard";
import { PatientProfile } from "./components/PatientProfile";
import { AIRiskPanel } from "./components/AIRiskPanel";
import { DoctorDashboard } from "./components/DoctorDashboard";
import { TelemedicineConsult } from "./components/TelemedicineConsult";
import { AdminDashboard } from "./components/AdminDashboard";

type UserRole = 'asha' | 'doctor' | 'admin' | null;
type Screen = 
  | 'login' 
  | 'asha-dashboard' 
  | 'patient-profile' 
  | 'ai-risk' 
  | 'doctor-dashboard' 
  | 'telemedicine'
  | 'admin-dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    if (role === 'asha') {
      setCurrentScreen('asha-dashboard');
    } else if (role === 'doctor') {
      setCurrentScreen('doctor-dashboard');
    } else if (role === 'admin') {
      setCurrentScreen('admin-dashboard');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentScreen('login');
    setSelectedPatientId('');
  };

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setCurrentScreen('patient-profile');
  };

  const handleViewRiskAnalysis = () => {
    setCurrentScreen('ai-risk');
  };

  const handleBackToASHA = () => {
    setCurrentScreen('asha-dashboard');
  };

  const handleBackToDoctor = () => {
    setCurrentScreen('doctor-dashboard');
  };

  const handleStartConsultation = () => {
    setCurrentScreen('telemedicine');
  };

  const handleBackToAdmin = () => {
    setCurrentScreen('admin-dashboard');
  };

  return (
    <div className="size-full">
      {currentScreen === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}

      {currentScreen === 'asha-dashboard' && (
        <ASHADashboard 
          onSelectPatient={handleSelectPatient}
          onBack={handleLogout}
        />
      )}

      {currentScreen === 'patient-profile' && (
        <PatientProfile 
          patientId={selectedPatientId}
          onBack={handleBackToASHA}
          onViewRiskAnalysis={handleViewRiskAnalysis}
        />
      )}

      {currentScreen === 'ai-risk' && (
        <AIRiskPanel 
          onBack={() => setCurrentScreen('patient-profile')}
        />
      )}

      {currentScreen === 'doctor-dashboard' && (
        <DoctorDashboard 
          onBack={handleLogout}
          onStartConsultation={handleStartConsultation}
        />
      )}

      {currentScreen === 'telemedicine' && (
        <TelemedicineConsult 
          onBack={handleBackToDoctor}
        />
      )}

      {currentScreen === 'admin-dashboard' && (
        <AdminDashboard 
          onBack={handleLogout}
        />
      )}
    </div>
  );
}
