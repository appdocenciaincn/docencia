import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DetailedCapacity from './pages/DetailedCapacity';
import SpecialtyDetail from './pages/SpecialtyDetail';
import Residents from './pages/Residents';
import ResidentRegistration from './pages/ResidentRegistration';
import Rotations from './pages/Rotations';
import ResidentProfile from './pages/ResidentProfile';
import Requests from './pages/Requests';
import Alerts from './pages/Alerts';
import Vacations from './pages/Vacations';
import Reports from './pages/Reports';
import History from './pages/History';
import Settings from './pages/Settings';
import ResidentDirectory from './pages/ResidentDirectory';
import ExternalRotationPortal from './pages/ExternalRotationPortal';
import ResidentPrint from './pages/ResidentPrint';
import CoordinacionControl from './pages/CoordinacionControl';
import CoordinacionRegistro from './pages/CoordinacionRegistro';
import CoordinacionTutores from './pages/CoordinacionTutores';
import CoordinacionRotaciones from './pages/CoordinacionRotaciones';
import JefaturaRotaciones from './pages/JefaturaRotaciones';
import JefaturaCalificaciones from './pages/JefaturaCalificaciones';
import JefaturaCupos from './pages/JefaturaCupos';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';


/**
 * Componente Principal de la Aplicación.
 * Maneja el enrutamiento base de la plataforma.
 */
function App() {
  return (
    <Router>
      {/* Botón Global para volver al inicio */}
      <ScrollToTop />
      
      <Routes>
        {/* Ruta del Login (Página Principal) */}
        <Route path="/login" element={<Login />} />
        
        {/* Rutas de Coordinación */}
        <Route path="/coordinacion/control" element={<CoordinacionControl />} />
        <Route path="/coordinacion/registro" element={<CoordinacionRegistro />} />
        <Route path="/coordinacion/tutores" element={<CoordinacionTutores />} />
        <Route path="/coordinacion/rotaciones" element={<CoordinacionRotaciones />} />

        {/* Ruta del Dashboard (Administración) */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Ruta de Matriz Detallada */}
        <Route path="/matriz-detallada" element={<DetailedCapacity />} />

        {/* Ruta de Directorio de Residentes */}
        <Route path="/residentes" element={<Residents />} />

        {/* Directorio General de Residentes (Activos y Ex-residentes) */}
        <Route path="/residentes/directorio" element={<ResidentDirectory />} />

        {/* Formulario de registro de nuevo residente */}
        <Route path="/residentes/nuevo" element={<ResidentRegistration />} />

        {/* Ficha de impresión de residente */}
        <Route path="/residentes/imprimir" element={<ResidentPrint />} />

        {/* Módulo de Rotaciones (Listado) */}
        <Route path="/rotaciones" element={<Rotations />} />

        {/* Perfil Detallado de Residente */}
        <Route path="/residentes/:id" element={<ResidentProfile />} />

        {/* Bandeja de Solicitudes */}
        <Route path="/solicitudes" element={<Requests />} />

        {/* Gestión de Vacaciones */}
        <Route path="/vacaciones" element={<Vacations />} />

        {/* Gestión de Alertas */}
        <Route path="/alertas" element={<Alerts />} />

        {/* Reportes y Análisis Académico */}
        <Route path="/reportes" element={<Reports />} />

        {/* Historial de Acciones y Cambios (Auditoría) */}
        <Route path="/historial" element={<History />} />

        {/* Configuración del Sistema (Cupos y Usuarios) */}
        <Route path="/configuracion" element={<Settings />} />

        {/* Rutas de Jefatura de Servicio */}
        <Route path="/jefatura/rotaciones" element={<JefaturaRotaciones />} />
        <Route path="/jefatura/calificaciones" element={<JefaturaCalificaciones />} />
        <Route path="/jefatura/cupos" element={<JefaturaCupos />} />

        {/* Ruta de Planificación por Subespecialidad (parámetro dinámico) */}
        <Route path="/especialidad/:name" element={<SpecialtyDetail />} />

        {/* Portal Público de Rotaciones Externas */}
        <Route path="/disponibilidad-externa" element={<ExternalRotationPortal />} />
        
        {/* Ruta de la Página Principal (Landing Page) */}
        <Route path="/" element={<Home />} />
        
        {/* Redirección por defecto si no coincide ninguna ruta */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
