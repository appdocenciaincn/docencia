import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ResidenciaDashboard from '../components/ResidentDnD/ResidenciaDashboard';
import logo from '../assets/logo.svg';

/* Componente para el Modal de Comparación de Solicitudes */
const RequestComparisonModal = ({ request, onClose, onAction }) => {
  if (!request) return null;
  
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-[98vw] h-[98vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        
        {/* Header del Comparador */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-amber-500/20">
              <span className="material-symbols-outlined text-3xl">compare</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">Revisión de Solicitud: {request.type}</h2>
              <p className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em]">{request.residentName} — {request.specialty} ({request.uni})</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="size-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Cuerpo del Comparador */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 dark:bg-slate-950">
           <div className="max-w-7xl mx-auto space-y-8">
              {/* Resumen del Cambio */}
              <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-6 flex items-start gap-6">
                <div className="size-12 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 flex items-center justify-center text-amber-500 flex-shrink-0">
                  <span className="material-symbols-outlined text-2xl">info</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-black text-amber-800 dark:text-amber-400 uppercase tracking-widest mb-2">Detalles de la Propuesta</h4>
                  <p className="text-sm text-amber-700 dark:text-amber-300 font-medium mb-4">{request.description}</p>
                  <div className="flex gap-4">
                    <div className="px-4 py-2 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-amber-200/50">
                      <span className="text-[9px] font-black text-slate-400 uppercase block">Actual</span>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400 line-through decoration-amber-500/50">{request.details.originalDate}</span>
                    </div>
                    <div className="size-8 flex items-center justify-center text-amber-500">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </div>
                    <div className="px-4 py-2 bg-amber-500/10 rounded-lg border border-amber-500/30">
                      <span className="text-[9px] font-black text-amber-500 uppercase block">Propuesto</span>
                      <span className="text-xs font-black text-amber-700 dark:text-amber-300">{request.details.proposedDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                   <button 
                    onClick={() => onAction(request.id, 'approve')}
                    className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all"
                   >
                     Aprobar Cambio
                   </button>
                   <button 
                    onClick={() => onAction(request.id, 'reject')}
                    className="px-6 py-3 bg-white dark:bg-slate-800 text-pink-500 border border-pink-500/20 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-pink-50 transition-all"
                   >
                     Rechazar
                   </button>
                </div>
              </div>

              {/* Vista Previa del Cronograma (Simulado con Resalte) */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 relative overflow-hidden">
                 {/* Fondo Atenuado */}
                 <div className="opacity-10 pointer-events-none select-none blur-[1px]">
                    <div className="h-[400px] border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-10">
                       <div className="grid grid-cols-12 gap-4 w-full px-10">
                          {Array.from({length: 12}).map((_, i) => (
                             <div key={i} className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
                          ))}
                       </div>
                       <div className="grid grid-cols-12 gap-4 w-full px-10">
                          {Array.from({length: 12}).map((_, i) => (
                             <div key={i} className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
                          ))}
                       </div>
                    </div>
                 </div>
                 
                 {/* Detalle Resaltado */}
                 <div className="absolute inset-0 flex items-center justify-center p-12 pointer-events-none">
                    <div className="bg-white dark:bg-slate-900 shadow-[0_0_100px_rgba(245,158,11,0.15)] rounded-2xl border-4 border-amber-500 p-8 w-full max-w-5xl pointer-events-auto">
                       <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
                          <h5 className="font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] italic">Previsualización de Impacto en Cronograma</h5>
                          <div className="flex gap-4">
                             <div className="flex items-center gap-2">
                                <div className="size-3 rounded shadow-sm bg-amber-500"></div>
                                <span className="text-[9px] font-black uppercase text-slate-500">Cambio Solicitado</span>
                             </div>
                             <div className="flex items-center gap-2">
                                <div className="size-3 rounded shadow-sm bg-slate-200 dark:bg-slate-700"></div>
                                <span className="text-[9px] font-black uppercase text-slate-500">Sin Cambios</span>
                             </div>
                          </div>
                       </div>

                       <div className="grid grid-cols-12 gap-2">
                          {['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'].map(m => {
                            const isProposed = request.details.proposedDate.toLowerCase().includes(m.toLowerCase());
                            return (
                              <div key={m} className={`group/month relative h-24 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all duration-500 ${
                                isProposed 
                                ? 'border-amber-500 bg-amber-500/10 shadow-lg ring-4 ring-amber-500/5' 
                                : 'border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
                              }`}>
                                <span className={`text-[10px] font-black ${isProposed ? 'text-amber-600' : 'text-slate-400'}`}>{m}</span>
                                {isProposed && (
                                  <>
                                    <div className="px-2 py-1 bg-amber-500 text-white text-[9px] font-black rounded uppercase animate-pulse">
                                      {request.details.module}
                                    </div>
                                    
                                    {/* Tooltip de Capacidad (Burbuja) */}
                                    <div className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-44 p-4 bg-slate-900 dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 pointer-events-none opacity-0 group-hover/month:opacity-100 group-hover/month:translate-y-[-4px] transition-all duration-300 z-[120]">
                                      <div className="flex items-center gap-2 mb-2">
                                        <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                        <span className="text-[9px] font-black text-white uppercase tracking-widest">Capacidad Real</span>
                                      </div>
                                      <p className="text-[10px] font-bold text-slate-300 mb-2 leading-tight uppercase">{request.details.module}</p>
                                      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-700">
                                         <div>
                                           <span className="text-[8px] font-black text-slate-500 uppercase block">Residentes</span>
                                           <span className="text-[10px] font-black text-white">4 / 6</span>
                                         </div>
                                         <div>
                                           <span className="text-[8px] font-black text-slate-500 uppercase block">Disponib.</span>
                                           <span className="text-[10px] font-black text-emerald-400 flex items-center gap-1">
                                             <span className="material-symbols-outlined text-[10px]">check_circle</span> OK
                                           </span>
                                         </div>
                                      </div>
                                      {/* Triángulo de la burbuja */}
                                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[8px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-slate-900 dark:border-t-slate-800"></div>
                                    </div>
                                  </>
                                )}
                              </div>
                            );
                          })}
                       </div>
                       
                       <p className="mt-8 text-[11px] text-slate-500 font-medium italic text-center">
                          * Este cambio afecta la rotación del mes de {request.details.proposedDate}. No se detectan conflictos con otras rotaciones.
                       </p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Módulo de Rotaciones - Listado General.
 * Permite el seguimiento del progreso académico y rotaciones de todos los residentes.
 */
const Rotations = () => {
  console.log("Rotations Dashboard v2.0 - Requests Active");
  const navigate = useNavigate();
  const [selectedResident, setSelectedResident] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [changeRequests, setChangeRequests] = useState([
    { 
      id: 'req-1', 
      residentId: '4', 
      residentName: 'Dra. Elena Paz Soldán', 
      specialty: 'NEUROCIRUGÍA',
      uni: 'Villarreal',
      type: 'Cambio de Fecha', 
      description: 'Mover Vascular de Octubre a Noviembre',
      details: {
        originalDate: 'Oct 2024',
        proposedDate: 'Nov 2024',
        module: 'Vascular'
      }
    },
    { 
      id: 'req-2', 
      residentId: '2', 
      residentName: 'Dra. Lucía Méndez Riva', 
      specialty: 'NEUROLOGÍA',
      uni: 'UPCH',
      type: 'Nueva Rotación', 
      description: 'Agregar Epilepsia en Diciembre',
      details: {
        originalDate: 'Vacio',
        proposedDate: 'Dic 2024',
        module: 'Epilepsia'
      }
    }
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('Todos');
  const [filterUni, setFilterUni] = useState('Todas');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const modalRef = useRef(null);

  // Función para alternar pantalla completa
  // Lógica para cerrar con la tecla ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedResident(null);
        setSelectedRequest(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      if (modalRef.current) {
        modalRef.current.requestFullscreen().catch((err) => {
          console.error(`Error al intentar activar pantalla completa: ${err.message}`);
        });
      }
    } else {
      document.exitFullscreen();
    }
  };

  // Lógica de Filtrado y Búsqueda
  const filteredData = rotationData.filter(res => {
    const matchesSearch = res.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          res.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          res.currentRotation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'Todos' || res.level === filterLevel;
    const matchesUni = filterUni === 'Todas' || res.uni === filterUni;
    return matchesSearch && matchesLevel && matchesUni;
  });

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleRequestAction = (requestId, action) => {
    // Simulación de procesamiento
    setChangeRequests(prev => prev.filter(r => r.id !== requestId));
    setSelectedRequest(null);
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 transition-all duration-300 overflow-hidden">
        
        {/* Encabezado del Módulo */}
        <header className="p-8 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Gestión de Rotaciones</h1>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                <span className="material-symbols-outlined text-sm">picture_as_pdf</span> PDF
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                <span className="material-symbols-outlined text-sm">description</span> EXCEL
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-8 pt-4">
          
          {/* Grid de Resúmenes (Resposicionada a la parte superior) */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-8">
            {[
              { label: 'R1 Activos', count: 45, color: 'border-l-primary', perc: 100 },
              { label: 'R2 Activos', count: 38, color: 'border-l-emerald-500', perc: 85 },
              { label: 'R3 Activos', count: 32, color: 'border-l-amber-500', perc: 70 },
              { label: 'R4 Activos', count: 15, color: 'border-l-blue-500', perc: 50 },
              { label: 'R5 Activos', count: 8,  color: 'border-l-purple-500', perc: 30 },
            ].map((stat, i) => (
              <div key={i} className={`bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm border-l-4 ${stat.color} hover:translate-y-[-2px] transition-all relative overflow-hidden group`}>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-10 text-primary group-hover:scale-110 group-hover:opacity-20 transition-all">groups</span>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 relative z-10">{stat.label}</p>
                <div className="flex items-baseline gap-2 relative z-10">
                  <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">{stat.count}</span>
                </div>
                <div className="mt-3 w-full bg-slate-50 dark:bg-slate-800 h-1 rounded-full overflow-hidden relative z-10">
                  <div className="bg-slate-300 dark:bg-slate-700 h-full rounded-full" style={{ width: `${stat.perc}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Barra de Filtros */}
          <section className="flex flex-wrap gap-4 items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
            <div className="flex items-center gap-2 px-2 border-r border-slate-100 dark:border-slate-800 mr-2">
              <span className="material-symbols-outlined text-primary text-xl">filter_alt</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Filtros</span>
            </div>
            
            <select 
              value={filterLevel}
              onChange={(e) => { setFilterLevel(e.target.value); setCurrentPage(1); }}
              className="h-10 rounded-xl bg-slate-50 dark:bg-slate-800 px-4 text-xs font-bold text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:border-primary transition-all outline-none cursor-pointer"
            >
              <option value="Todos">Todos los Niveles</option>
              <option value="R1">R1</option>
              <option value="R2">R2</option>
              <option value="R3">R3</option>
              <option value="R4">R4</option>
              <option value="R5">R5</option>
            </select>

            <select 
              value={filterUni}
              onChange={(e) => { setFilterUni(e.target.value); setCurrentPage(1); }}
              className="h-10 rounded-xl bg-slate-50 dark:bg-slate-800 px-4 text-xs font-bold text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:border-primary transition-all outline-none cursor-pointer"
            >
              <option value="Todas">Todas las Universidades</option>
              <option value="UNMSM">UNMSM</option>
              <option value="UPCH">UPCH</option>
              <option value="USMP">USMP</option>
              <option value="Villarreal">Villarreal</option>
            </select>

            <div className="flex-1 max-w-sm ml-auto">
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={handleSearch}
                  placeholder="Buscar por nombre o especialidad..." 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl pl-10 pr-4 h-10 text-xs font-medium focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            
            {/* Tabla de Residentes (Columna Principal) */}
            <div className="xl:col-span-3 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400">
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">Residente</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">Nivel</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">Rotación Actual</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">Progreso</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">Restante</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                      {paginatedData.map((res, i) => (
                        <tr 
                          key={res.id} 
                          onClick={() => setSelectedResident(res)}
                          className="group hover:bg-slate-50/50 dark:hover:bg-primary/5 cursor-pointer transition-all"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 group-hover:border-primary/50 transition-all flex items-center justify-center font-black text-[10px] text-primary">
                                {res.initials}
                              </div>
                              <div>
                                <span className="block text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors leading-tight">{res.name}</span>
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{res.uni}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${res.levelColor}`}>
                              {res.level}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase">{res.specialty}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{res.currentRotation}</p>
                          </td>
                          <td className="px-6 py-4 min-w-[200px]">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-full transition-all duration-1000 shadow-[0_0_8px_rgba(155,25,23,0.3)]" style={{ width: `${res.progress}%` }}></div>
                              </div>
                              <span className="text-xs font-black text-primary w-10">{res.progress}%</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs font-bold text-slate-500">{res.remaining}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Footer de Paginación Simple */}
                <div className="bg-slate-50/50 dark:bg-slate-800/30 px-6 py-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Mostrando {paginatedData.length} de {filteredData.length} residentes (Página {currentPage} de {totalPages})
                  </span>
                  <div className="flex gap-2">
                    <button 
                      disabled={currentPage === 1}
                      onClick={(e) => { e.stopPropagation(); setCurrentPage(prev => Math.max(1, prev - 1)); }}
                      className={`size-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 transition-all ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'text-slate-400 hover:text-primary hover:border-primary'}`}
                    >
                      <span className="material-symbols-outlined text-lg">chevron_left</span>
                    </button>
                    <button 
                      disabled={currentPage === totalPages}
                      onClick={(e) => { e.stopPropagation(); setCurrentPage(prev => Math.min(totalPages, prev + 1)); }}
                      className={`size-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 transition-all ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : 'text-slate-400 hover:text-primary hover:border-primary'}`}
                    >
                      <span className="material-symbols-outlined text-lg">chevron_right</span>
                    </button>
                  </div>
                </div>
              </div>

              </div>

            {/* Columna Lateral */}
            <div className="xl:col-span-1 space-y-6">
              
              {/* Sección: Solicitudes de Cambio (Reubicada aquí con el color original) */}
              <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-3xl p-6 shadow-sm">
                <div className="border-b border-amber-200/50 dark:border-amber-800/50 pb-4 mb-6 flex justify-between items-center">
                  <h3 className="text-xs font-black text-amber-900 dark:text-amber-100 uppercase tracking-widest">Solicitudes de Cambio</h3>
                  <span className="px-2 py-0.5 bg-amber-500 text-white text-[10px] font-black rounded-lg shadow-sm shadow-amber-500/20">{changeRequests.length}</span>
                </div>
                
                <div className="space-y-4">
                  {changeRequests.map((req) => (
                    <div 
                      key={req.id} 
                      onClick={() => setSelectedRequest(req)}
                      className="p-4 rounded-2xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 hover:border-amber-500 transition-all cursor-pointer group shadow-sm animate-in fade-in slide-in-from-right-4 duration-300"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">{req.type}</span>
                        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleRequestAction(req.id, 'accept'); }}
                            className="size-7 flex items-center justify-center rounded-xl bg-emerald-500 text-white hover:scale-110 transition-all shadow-lg shadow-emerald-500/20"
                            title="Aceptar"
                          >
                            <span className="material-symbols-outlined text-sm">check</span>
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleRequestAction(req.id, 'reject'); }}
                            className="size-7 flex items-center justify-center rounded-xl bg-pink-500 text-white hover:scale-110 transition-all shadow-lg shadow-pink-500/20"
                            title="Rechazar"
                          >
                            <span className="material-symbols-outlined text-sm">close</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-xs font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors leading-tight mb-2 uppercase tracking-tighter">{req.residentName}</p>
                      <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">{req.description}</p>
                    </div>
                  ))}
                  {changeRequests.length === 0 && (
                    <div className="py-12 text-center space-y-3 opacity-40">
                      <span className="material-symbols-outlined text-4xl text-slate-300">task_alt</span>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Sin solicitudes pendientes</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Tip de Auditoría */}
              <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl p-6 flex flex-col gap-3 relative overflow-hidden group">
                <span className="material-symbols-outlined text-primary text-4xl opacity-20 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform">lightbulb</span>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">campaign</span>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest">Tip de Auditoría</p>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed z-10">
                  El cumplimiento global ha subido un <strong className="text-primary font-black">15%</strong> este trimestre. Los R3 presentan el mayor nivel de reportes al día.
                </p>
              </div>
            </div>
          </div>
        </main>

        <footer className="px-8 py-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center transition-colors">
          <p className="text-slate-400 text-[10px] uppercase font-black tracking-[0.4em] opacity-40 select-none">
            © 2024 INSTITUTO NACIONAL DE CIENCIAS NEUROLÓGICAS — UNIDAD DE DOCENCIA
          </p>
        </footer>

        {/* Modal de Detalle de Rotaciones */}
        {selectedResident && (
          <div ref={modalRef} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 w-[95vw] h-[95vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
              
              {/* Header del Modal */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20">
                    {selectedResident.initials}
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{selectedResident.name}</h2>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{selectedResident.uni} — {selectedResident.specialty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {/* Botón de Pantalla Completa Real */}
                  <button 
                    onClick={toggleFullScreen}
                    className="size-10 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
                    title="Pantalla Completa"
                  >
                    <span className="material-symbols-outlined">fullscreen</span>
                  </button>
                  {/* Botón de Cerrar Modal */}
                  <button 
                    onClick={() => setSelectedResident(null)}
                    className="size-10 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              </div>

              {/* Contenido del Modal (Perfil Completo Integrado) */}
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50 dark:bg-slate-950 transition-all duration-300">
                <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  
                  {/* Hero Section: Perfil */}
                  <header className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
                    <div className="relative z-10 shrink-0">
                      <div className="size-28 rounded-2xl rotate-3 group-hover:rotate-0 transition-transform bg-primary p-1 shadow-2xl shadow-primary/20">
                        <div className="w-full h-full rounded-[20px] overflow-hidden bg-slate-200 border-2 border-white dark:border-slate-900">
                          {/* Imagen del Residente - Placeholder dinámico */}
                          <img alt="Residente" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG5Q41w1XYKMTZrBiI-YTEBBYjxHZrkP5Y5TzvYF0-6-TAC2s34cVuobnfEXj4DL1QtNIEDaJFXZgIU7zK48imHOR7h5UUDifqU8ltRBPSA51dwiuK4JAqg7ivYAUyHz6xgcQs5cyqeEJLmiUCLAotWKC11VddlbPhVncUGSelyLyMiTkA-xT_RDXVS9Fhj14yjB_1NMOY8CyEU8neT_yhdebLWpMwII457lVyUYqbH58BTQBGwrarFKAhzelR1hmd4TmTa60E5p2R" />
                        </div>
                      </div>
                      <div className="absolute -bottom-2 -right-2 size-8 bg-emerald-500 border-4 border-white dark:border-slate-900 rounded-full shadow-lg"></div>
                    </div>

                    <div className="flex-1 z-10 text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4 justify-center md:justify-start">
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{selectedResident.name}</h1>
                        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/20">
                          {selectedResident.level === 'R1' ? 'Primer Año (R1)' : 
                           selectedResident.level === 'R2' ? 'Segundo Año (R2)' : 
                           selectedResident.level === 'R3' ? 'Tercer Año (R3)' : 
                           selectedResident.level === 'R4' ? 'Cuarto Año (R4)' : 
                           selectedResident.level === 'R5' ? 'Quinto Año (R5)' : selectedResident.level}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-slate-500 font-bold text-sm uppercase tracking-tighter">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">medical_information</span>
                          Especialidad: {selectedResident.specialty}
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">badge</span>
                          CMP: 12345-RE
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">apartment</span>
                          Universidad: {selectedResident.uni}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 z-10 w-full md:w-auto flex flex-col sm:flex-row gap-3">
                      {/* Mostrar si este residente tiene una solicitud pendiente */}
                      {changeRequests.find(r => r.residentId === selectedResident.id) && (
                        <button 
                          onClick={() => setSelectedRequest(changeRequests.find(r => r.residentId === selectedResident.id))}
                          className="flex-1 bg-amber-500 text-white px-6 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                        >
                          <span className="material-symbols-outlined text-sm">warning</span> Ver Solicitud de Cambio
                        </button>
                      )}
                      <button className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 px-6 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2" onClick={() => window.print()}>
                        <span className="material-symbols-outlined text-sm">print</span> Imprimir
                      </button>
                      <button className="flex-1 bg-primary text-white px-6 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-sm">description</span> Descargar EXCEL
                      </button>
                    </div>
                  </header>

                  <div className="space-y-8">
                    {/* Dashboard Interactivo (Contiene Timeline y Sidebar de Reglas/Stats) */}
                    <ResidenciaDashboard resident={selectedResident} />

                    {/* Historial Académico y Desempeño (Full width below the dashboard or in a specific layout) */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                      <div className="lg:col-span-3">
                        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                          <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                            <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest">Historial Operativo de Rotación</h3>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left">
                              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                {profileData.rotations.map((rot, idx) => (
                                  <tr key={idx} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                    <td className="px-8 py-6 uppercase tracking-tighter">
                                      <p className="text-sm font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors">{rot.area}</p>
                                      <p className="text-[10px] text-slate-400 font-bold">Tutor: {rot.tutor}</p>
                                    </td>
                                    <td className="px-8 py-6 text-[10px] font-black text-slate-400">{rot.period}</td>
                                    <td className="px-8 py-6 font-black text-emerald-500 text-lg">{rot.score || '-'}</td>
                                    <td className="px-8 py-6">
                                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase ${rot.statusColor}`}>{rot.status}</span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* ÁREA DE IMPRESIÓN (OCULTA POR DEFECTO) */}
      {selectedResident && (
        <div id="printable-area" className="hidden print:block bg-white text-slate-900 p-8 w-full">
          <header className="flex justify-between items-center border-b-2 border-[#aa0024] pb-4 mb-4">
            <div className="flex items-center gap-6">
              <img src={logo} alt="INCN Logo" className="h-10 w-auto object-contain" style={{ height: '45px' }} />
              <div className="max-w-[750px]">
                <h1 className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] leading-tight">Ministerio de Salud</h1>
                <h2 className="text-2xl font-black text-[#aa0024] uppercase italic tracking-tighter leading-none mb-1">SISTEMA DE GESTIÓN DE DOCENCIA — INCN</h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Unidad de Capacitación • Coordinación de Residentado</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-slate-900 uppercase tracking-tighter">Ficha de Rotación Individual</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Generado: {new Date().toLocaleDateString('es-PE')}</p>
            </div>
          </header>

          <section className="mb-4 bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-[1fr_auto] gap-10">
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-[#aa0024] uppercase tracking-widest mb-2 border-b border-[#aa0024]/20 pb-1">Datos Globales del Residente</h3>
              <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
                <p><span className="font-black text-slate-400 uppercase text-[9px] min-w-[100px] inline-block tracking-widest">Nombre:</span> <span className="font-bold text-slate-900 uppercase italic">{selectedResident.name}</span></p>
                <p><span className="font-black text-slate-400 uppercase text-[9px] min-w-[100px] inline-block tracking-widest">CMP:</span> <span className="font-bold text-slate-900">12345-RE</span></p>
                <p><span className="font-black text-slate-400 uppercase text-[9px] min-w-[100px] inline-block tracking-widest">Especialidad:</span> <span className="font-bold text-slate-900 uppercase">{selectedResident.specialty}</span></p>
                <p><span className="font-black text-slate-400 uppercase text-[9px] min-w-[100px] inline-block tracking-widest">Universidad:</span> <span className="font-bold text-slate-900 uppercase">{selectedResident.uni}</span></p>
              </div>
            </div>
            <div className="text-center">
               <div className="size-24 border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                 <img src={selectedResident.img} alt="Resident Profile" className="size-full object-cover grayscale" />
               </div>
               <p className="text-[7px] font-black text-slate-300 uppercase mt-2 tracking-widest italic">Archivo INCN</p>
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-black text-[#aa0024] uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">calendar_month</span>
              Cronograma Operativo de Rotaciones por Año Académico
            </h3>
            <div className="w-full overflow-hidden border border-slate-300 rounded-lg shadow-sm">
              <table className="w-full border-collapse text-[9px]">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-5 px-3 border border-slate-800 text-left min-w-[140px] tracking-widest uppercase">Año Académico</th>
                    {['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'].map(m => (
                      <th key={m} className="py-5 px-2 border border-slate-800 text-center font-black tracking-tighter">{m}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map(year => (
                    <tr key={year} className="hover:bg-slate-50 transition-colors">
                      <td className="py-1.5 px-3 border border-slate-300 font-bold bg-slate-100 uppercase tracking-tighter text-slate-700">
                        ROTA. AÑO R{year} (202{2+year})
                      </td>
                      {[...Array(12)].map((_, monthIdx) => {
                         return (
                           <td key={monthIdx} className="py-1.5 px-2 border border-slate-200 text-center uppercase font-black text-[7px] text-slate-800 min-w-[60px]">
                             {/* Lógica de placeholder para demostrar la capacidad de la tabla */}
                             {monthIdx % 3 === 0 ? selectedResident.specialty : (monthIdx % 3 === 1 ? 'Electiva' : 'Libre')}
                           </td>
                         );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[8px] font-medium text-slate-400 italic">* Este documento es una representación oficial del plan de estudios registrado en la base de datos INCN.</p>
          </section>

          <footer className="mt-12 flex justify-between px-20">
            <div className="text-center space-y-2">
              <div className="w-56 border-b-2 border-slate-900 pt-10"></div>
              <p className="text-[9px] font-black uppercase text-slate-900">Dr(a). {selectedResident.name}</p>
              <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">Firma del Médico Residente</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-56 border-b-2 border-slate-900 pt-10"></div>
              <p className="text-[9px] font-black uppercase text-slate-900">Jefatura de Docencia</p>
              <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">Sello y Firma Autorizada</p>
            </div>
          </footer>

          <div className="absolute bottom-6 left-8 right-8 flex justify-between text-[7px] font-black text-slate-300 uppercase italic tracking-[0.2em]">
            <span>Docencia INCN - Plataforma de Gestión Académica © 2026</span>
            <span>Ref: INCN-DOC-{selectedResident.initials}-{Math.floor(Math.random()*10000)}</span>
          </div>
        </div>
      )}

      <style>
        {`
          @media print {
            @page { size: landscape; margin: 10mm; }
            
            /* Ocultar UI normal */
            body { 
              visibility: hidden !important; 
              background: white !important;
            }
            
            #printable-area, #printable-area * { 
              visibility: visible !important; 
            }

            #printable-area {
              display: block !important;
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              background: white !important;
              margin: 0 !important;
              padding: 0 !important;
            }

            /* Espaciado de tabla forzado */
            #printable-area table tr {
              border-bottom: 1px solid #e2e8f0 !important;
            }
            
            #printable-area table td, 
            #printable-area table th {
              padding-top: 6px !important;
              padding-bottom: 6px !important;
              border: 1px solid #e2e8f0 !important;
              line-height: 1 !important;
            }

            #printable-area header img {
              height: 45px !important;
              width: auto !important;
            }

            /* Forzar colores de fondo para impresión */
            * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .bg-slate-50 { background-color: #f8fafc !important; }
            .bg-slate-100 { background-color: #f1f5f9 !important; }
            .bg-slate-900 { background-color: #0f172a !important; }
          }
        `}
      </style>

      {/* Modal de Comparación de Solicitudes */}
        {selectedRequest && (
          <RequestComparisonModal 
            request={selectedRequest} 
            onClose={() => setSelectedRequest(null)} 
            onAction={handleRequestAction}
          />
        )}
      </div>
    </Layout>
  );
};

// Mock para todos los niveles de residencia
const levelMap = {
  'R1': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  'R2': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  'R3': 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
  'R4': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  'R5': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
};

// Datos Mock para el listado de rotaciones (20 residentes para probar paginación)
const rotationData = [
  { id: '1', name: 'Dr. Arnaldo Quispe Ortiz', initials: 'AQ', uni: 'UNMSM', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROLOGÍA', currentRotation: 'Epilepsia', progress: 68, remaining: '6 meses' },
  { id: '2', name: 'Dra. Lucía Méndez Riva', initials: 'LM', uni: 'UPCH', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROLOGÍA', currentRotation: 'Vascular', progress: 91, remaining: '4 meses' },
  { id: '3', name: 'Dr. Carlos Tello Mendoza', initials: 'CT', uni: 'USMP', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROPEDIATRÍA', currentRotation: 'Neurofisiología', progress: 45, remaining: '8 meses' },
  { id: '4', name: 'Dra. Elena Paz Soldán', initials: 'EP', uni: 'Villarreal', level: 'R4', levelColor: levelMap['R4'], specialty: 'NEUROCIRUGÍA', currentRotation: 'Neurooncología', progress: 22, remaining: '10 meses' },
  { id: '5', name: 'Dr. Ricardo Palma Vera', initials: 'RP', uni: 'UNMSM', level: 'R5', levelColor: levelMap['R5'], specialty: 'NEUROCIRUGÍA', currentRotation: 'Columna', progress: 88, remaining: '2 meses' },
  { id: '6', name: 'Dra. Sofia Loreto Paz', initials: 'SL', uni: 'UPCH', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROLOGÍA', currentRotation: 'Urgencias', progress: 15, remaining: '11 meses' },
  { id: '7', name: 'Dr. Miguel Grau Seminario', initials: 'MG', uni: 'USMP', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROLOGÍA', currentRotation: 'Cefalea', progress: 55, remaining: '6 meses' },
  { id: '8', name: 'Dra. Maria Parado Bellido', initials: 'MP', uni: 'Villarreal', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROPEDIATRÍA', currentRotation: 'Genética', progress: 77, remaining: '3 meses' },
  { id: '9', name: 'Dr. Andres Avelino Caceres', initials: 'AC', uni: 'UNMSM', level: 'R4', levelColor: levelMap['R4'], specialty: 'NEUROCIRUGÍA', currentRotation: 'Vascular', progress: 34, remaining: '9 meses' },
  { id: '10', name: 'Dra. Micaela Bastidas Puyucawa', initials: 'MB', uni: 'UPCH', level: 'R5', levelColor: levelMap['R5'], specialty: 'NEUROCIRUGÍA', currentRotation: 'Funcional', progress: 95, remaining: '1 mes' },
  { id: '11', name: 'Dr. Francisco Bolognesi Cervantes', initials: 'FB', uni: 'USMP', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROLOGÍA', currentRotation: 'General', progress: 41, remaining: '7 meses' },
  { id: '12', name: 'Dra. Clorinda Matto de Turner', initials: 'CM', uni: 'Villarreal', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROLOGÍA', currentRotation: 'Dementias', progress: 62, remaining: '5 meses' },
  { id: '13', name: 'Dr. José de la Riva-Agüero', initials: 'JR', uni: 'UNMSM', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROPEDIATRÍA', currentRotation: 'Metabólica', progress: 28, remaining: '10 meses' },
  { id: '14', name: 'Dra. Flora Tristán Moscoso', initials: 'FT', uni: 'UPCH', level: 'R4', levelColor: levelMap['R4'], specialty: 'NEUROCIRUGÍA', currentRotation: 'Sbase', progress: 49, remaining: '8 meses' },
  { id: '15', name: 'Dr. Víctor Raúl Haya de la Torre', initials: 'VH', uni: 'USMP', level: 'R5', levelColor: levelMap['R5'], specialty: 'NEUROCIRUGÍA', currentRotation: 'Gral. II', progress: 79, remaining: '4 meses' },
  { id: '16', name: 'Dra. Chabuca Granda Larco', initials: 'CG', uni: 'Villarreal', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROLOGÍA', currentRotation: 'Electromiografía', progress: 8, remaining: '12 meses' },
  { id: '17', name: 'Dr. Cesar Vallejo Mendoza', initials: 'CV', uni: 'UNMSM', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROLOGÍA', currentRotation: 'Movi. Involunt', progress: 40, remaining: '7 meses' },
  { id: '18', name: 'Dra. Blanca Varela Gonzales', initials: 'BV', uni: 'UPCH', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROPEDIATRÍA', currentRotation: 'Epilepsia Ped.', progress: 12, remaining: '11 meses' },
  { id: '19', name: 'Dr. Javier Pérez de Cuéllar', initials: 'JP', uni: 'USMP', level: 'R1', levelColor: levelMap['R1'], specialty: 'NEUROLOGÍA', currentRotation: 'Stroke', progress: 98, remaining: '0 meses' },
  { id: '20', name: 'Dra. Angélica Palma del Campo', initials: 'AP', uni: 'Villarreal', level: 'R2', levelColor: levelMap['R2'], specialty: 'NEUROLOGÍA', currentRotation: 'Neuroimagen', progress: 30, remaining: '9 meses' }
];

// Datos Mock para el perfil detallado del residente (Ficha completa)
const profileData = {
  rotations: [
    {
      area: 'Epilepsia y Sueño',
      tutor: 'Dr. Alberto Gonzales',
      period: 'May 2023 - Jul 2023',
      score: 18.5,
      status: 'Aprobado',
      statusColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 shadow-sm shadow-emerald-500/10'
    },
    {
      area: 'Neurología Vascular',
      tutor: 'Dra. Maria Torres',
      period: 'Ago 2023 - Oct 2023',
      score: 17.2,
      status: 'Aprobado',
      statusColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 shadow-sm shadow-emerald-500/10'
    },
    {
      area: 'Enfermedades Involuntarias',
      tutor: 'Dr. Ricardo Espinoza',
      period: 'Nov 2023 - Ene 2024',
      score: 16.8,
      status: 'Aprobado',
      statusColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 shadow-sm shadow-emerald-500/10'
    },
    {
      area: 'Neuro-Infectología',
      tutor: 'Dr. Roberto Luque',
      period: 'Feb 2024 - Abr 2024',
      score: null,
      status: 'En Proceso',
      statusColor: 'bg-primary/10 text-primary animate-pulse shadow-sm shadow-primary/10'
    }
  ]
};

export default Rotations;
