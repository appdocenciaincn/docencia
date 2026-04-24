import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * Módulo de Solicitudes (Bandeja de Aprobación).
 * Permite a los coordinadores gestionar cambios de rotación y cupos.
 * Implementa una vista dividida (Inbox y Detalle).
 */
const Requests = () => {
  // Datos mock para las solicitudes
  const [requests, setRequests] = useState([
    {
      id: 'RS-2024-089',
      resident: 'Dr. Ricardo Salinas',
      level: 'R3',
      specialty: 'Neurología',
      currentRotation: 'UCI Neurológica',
      requestedRotation: 'Neurocirugía Funcional',
      priority: 'Urgente',
      timestamp: 'Ayer, 09:30 AM',
      status: 'Pendiente',
      justification: 'Solicito formalmente el cambio de rotación debido a que mi proyecto de tesis de especialidad se centra en la "Estimulación Cerebral Profunda en Pacientes con Parkinson", el cual requiere un seguimiento intensivo en el servicio de Neurocirugía Funcional durante los meses propuestos.',
      documents: [
        { name: 'Carta_Tutor_Aprobacion.pdf', size: '1.2 MB', type: 'pdf' },
        { name: 'Protocolo_Tesis_V2.docx', size: '850 KB', type: 'doc' }
      ],
      availability: 75 // 75% ocupado
    },
    {
      id: 'ME-2024-102',
      resident: 'Dra. Maria Espinoza',
      level: 'R1',
      specialty: 'Neurología General',
      currentRotation: 'Pediatría',
      requestedRotation: 'Neurología Infantil',
      priority: 'Regular',
      timestamp: 'Hace 5 horas',
      status: 'Pendiente',
      justification: 'Requiero adelantar mi rotación por Neurología Infantil para alinearme con el cronograma de clases teóricas de la facultad, las cuales inician el próximo mes.',
      documents: [
        { name: 'Horario_Facultad.pdf', size: '400 KB', type: 'pdf' }
      ],
      availability: 25 // 25% ocupado
    },
    {
      id: 'CM-2024-045',
      resident: 'Dr. Carlos Mendoza',
      level: 'R2',
      specialty: 'Neurocirugía',
      currentRotation: 'Trauma',
      requestedRotation: 'Rehabilitación',
      priority: 'Regular',
      timestamp: 'Ayer',
      status: 'Pendiente',
      justification: 'Cambio solicitado por reestructuración del servicio de procedencia.',
      documents: [],
      availability: 100 // Lleno
    }
  ]);

  const [selectedId, setSelectedId] = useState(requests[0].id);
  const selectedRequest = requests.find(r => r.id === selectedId);

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-slate-50/30 dark:bg-slate-950/20">
        
        {/* Header de la Sección */}
        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
            <span>Gestión Académica</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-primary">Bandeja de Aprobaciones</span>
          </div>
          <h1 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            Bandeja de Aprobaciones
          </h1>
          <p className="text-xs text-slate-500 font-medium italic mt-1">
            Gestión centralizada de cambios de rotación y cupos clínicos
          </p>
        </div>

        {/* Contenedor Principal Split-View */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Panel Izquierdo: Lista de Solicitudes (Inbox) */}
          <section className="w-80 sm:w-96 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-slate-900/50">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Pendientes ({requests.length})
              </span>
              <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">
                Ver Historial
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {requests.map(req => (
                <div 
                  key={req.id}
                  onClick={() => setSelectedId(req.id)}
                  className={`
                    p-5 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition-all relative
                    ${selectedId === req.id 
                      ? 'bg-primary/5 border-l-4 border-l-primary' 
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 border-l-4 border-l-transparent'}
                  `}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`
                      text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter
                      ${req.priority === 'Urgente' ? 'bg-red-100 text-red-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}
                    `}>
                      {req.priority}
                    </span>
                    <span className="text-[9px] font-medium text-slate-400">{req.timestamp}</span>
                  </div>
                  <p className={`font-bold text-sm ${selectedId === req.id ? 'text-primary' : 'text-slate-700 dark:text-slate-200'}`}>
                    {req.resident}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium mb-3">
                    {req.level} • {req.specialty}
                  </p>
                  <div className="flex items-center gap-2 bg-slate-50/80 dark:bg-slate-800/50 p-2 rounded-lg border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[9px] font-bold text-slate-400 uppercase truncate">{req.currentRotation}</span>
                    <span className="material-symbols-outlined text-[14px] text-primary">arrow_forward</span>
                    <span className="text-[9px] font-black text-primary uppercase truncate">{req.requestedRotation}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Panel Derecho: Detalle de la Solicitud */}
          <section className="flex-1 bg-white dark:bg-slate-900 flex flex-col overflow-y-auto custom-scrollbar">
            {selectedRequest ? (
              <>
                {/* Cabecera del Detalle (Hero) */}
                <div className="p-8 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                    <div className="flex gap-5 items-center">
                      <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border-2 border-primary/20 shadow-inner">
                        <span className="material-symbols-outlined text-4xl">account_circle</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">{selectedRequest.resident}</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                          Exp: {selectedRequest.id} • Residente {selectedRequest.level}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500 text-[10px] font-black uppercase tracking-widest mb-2 border border-yellow-200 dark:border-yellow-900/50">
                        {selectedRequest.status}
                      </span>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Enviado: {selectedRequest.timestamp}</p>
                    </div>
                  </div>

                  {/* Comparativa de Rotación */}
                  <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
                    <div className="md:col-span-3 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Estado Actual</p>
                      <h4 className="font-black text-slate-700 dark:text-slate-200 uppercase text-lg leading-tight">{selectedRequest.currentRotation}</h4>
                      <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-tighter">Sede Central INCN</p>
                    </div>
                    <div className="md:col-span-1 flex items-center justify-center">
                      <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                        <span className="material-symbols-outlined text-2xl animate-pulse">keyboard_double_arrow_right</span>
                      </div>
                    </div>
                    <div className="md:col-span-3 bg-primary/5 p-5 rounded-2xl border border-primary/10">
                      <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-2">Rotación Solicitada</p>
                      <h4 className="font-black text-primary uppercase text-lg leading-tight">{selectedRequest.requestedRotation}</h4>
                      <p className="text-[10px] text-primary/70 font-bold mt-1 uppercase tracking-tighter">Periodo: Prox. Trimestre 2024</p>
                    </div>
                  </div>
                </div>

                {/* Cuerpo del Detalle */}
                <div className="p-8 space-y-10">
                  
                  {/* Justificación */}
                  <div>
                    <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-lg">subject</span>
                      Justificación del Residente
                    </h3>
                    <div className="bg-slate-50 dark:bg-slate-800/30 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 leading-relaxed text-sm text-slate-600 dark:text-slate-400">
                      {selectedRequest.justification}
                    </div>
                  </div>

                  {/* Documentos */}
                  {selectedRequest.documents.length > 0 && (
                    <div>
                      <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-lg">attachment</span>
                        Documentos Probatorios
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedRequest.documents.map((doc, idx) => (
                          <button key={idx} className="flex items-center gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group text-left shadow-sm hover:shadow-md">
                            <div className={`
                              size-12 rounded-xl flex items-center justify-center text-white shadow-sm
                              ${doc.type === 'pdf' ? 'bg-red-500' : 'bg-blue-500'}
                            `}>
                              <span className="material-symbols-outlined">{doc.type === 'pdf' ? 'picture_as_pdf' : 'description'}</span>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate max-w-[150px]">{doc.name}</p>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{doc.size}</p>
                            </div>
                            <span className="material-symbols-outlined ml-auto text-slate-300 group-hover:text-primary transition-colors">download</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Disponibilidad */}
                  <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <span className="material-symbols-outlined text-8xl text-primary">analytics</span>
                    </div>
                    <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                      <span className="material-symbols-outlined text-lg">event_available</span>
                      Validación de Capacidad Docente
                    </h3>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="flex-1 w-full">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">
                          <span>Ocupación en {selectedRequest.requestedRotation}</span>
                          <span className={selectedRequest.availability > 90 ? 'text-red-600' : 'text-primary'}>
                            {selectedRequest.availability}% Ocupado
                          </span>
                        </div>
                        <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner flex">
                          <div 
                            className={`h-full transition-all duration-1000 ${selectedRequest.availability > 90 ? 'bg-red-500' : 'bg-primary'}`}
                            style={{ width: `${selectedRequest.availability}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-center md:text-right shrink-0">
                        <div className={`
                          flex items-center gap-2 font-black uppercase text-sm mb-1
                          ${selectedRequest.availability < 100 ? 'text-green-600' : 'text-red-600'}
                        `}>
                          <span className="material-symbols-outlined">
                            {selectedRequest.availability < 100 ? 'check_circle' : 'cancel'}
                          </span>
                          <span>{selectedRequest.availability < 100 ? 'Cupo Disponible' : 'Sin Cupos'}</span>
                        </div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Lista de Espera: 03 Residentes</p>
                      </div>
                    </div>
                  </div>

                  {/* Campo de Acción */}
                  <div className="pt-10 border-t border-slate-100 dark:border-slate-800">
                    <div className="mb-6">
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">
                        Resolución y Comentarios <span className="text-primary italic">(Obligatorio)</span>
                      </label>
                      <textarea 
                        className="w-full rounded-2xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary min-h-[120px] p-6 text-sm placeholder:italic shadow-inner"
                        placeholder="Escriba los fundamentos de su aprobación o rechazo..."
                      ></textarea>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-end gap-4">
                      <button className="px-8 py-4 rounded-2xl border border-red-200 text-red-600 font-black uppercase text-[10px] tracking-widest hover:bg-red-50 dark:hover:bg-red-900/20 transition-all flex items-center justify-center gap-3">
                        <span className="material-symbols-outlined text-lg">block</span>
                        Rechazar Solicitud
                      </button>
                      <button className="px-10 py-4 rounded-2xl bg-primary text-white font-black uppercase text-[10px] tracking-widest hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20">
                        <span className="material-symbols-outlined text-lg">check_circle</span>
                        Aprobar Solicitud
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8">
                <span className="material-symbols-outlined text-6xl mb-4 opacity-20">dock</span>
                <p className="text-sm font-bold uppercase tracking-widest opacity-40">Seleccione una solicitud para ver el detalle</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Requests;
