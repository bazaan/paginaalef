import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/dashboard/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { Patients } from './components/dashboard/Patients';
import { Appointments } from './components/dashboard/Appointments';
import Treatments from './components/dashboard/Treatments';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';
import QueEsRecepcionistaIA from './pages/QueEsRecepcionistaIA';
import TerminosCondiciones from './pages/TerminosCondiciones';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { AppointmentProvider } from './context/AppointmentContext';
import { PatientProvider } from './context/PatientContext';
import { Toaster } from 'react-hot-toast';
import { NotificationProvider } from './context/NotificationContext';

function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <PatientProvider>
          <AppointmentProvider>
            <Toaster position="top-right" />
            <Routes>
              {/* Ruta principal - Landing page */}
              <Route path="/" element={<LandingPage />} />
              
              {/* Ruta de autenticación */}
              <Route path="/login" element={<Login />} />
              
              {/* Ruta educativa sobre recepcionista IA */}
              <Route path="/que-es-recepcionista-ia" element={<QueEsRecepcionistaIA />} />
              
              {/* Ruta de Términos y Condiciones */}
              <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
              
              {/* Rutas protegidas del dashboard */}
              <Route path="/dashboard" element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="patients" element={<Patients />} />
                  <Route path="appointments" element={<Appointments />} />
                  <Route path="treatments" element={<Treatments />} />
                </Route>
              </Route>
            </Routes>
          </AppointmentProvider>
        </PatientProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}

export default App; 