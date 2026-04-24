import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ResidenciaDashboard from '../components/ResidentDnD/ResidenciaDashboard';
import { useRef } from 'react';

/**
 * CoordinacionControl.jsx
 * Panel de seguimiento académico para el Coordinador Universitario.
 * Muestra los residentes asignados a su universidad (UNMSM, UNFV, USMP).
 */
const CoordinacionControl = () => {
  const navigate = useNavigate();
  const [activeTab] = useState('control');
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState(coordinationData);
  const [selectedResidentForRotation, setSelectedResidentForRotation] = useState(null);
  const [selectedResidentForProfile, setSelectedResidentForProfile] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const modalRef = useRef(null);
  
  // Perfil del Coordinador (Dinamismo de género)
  const [coordinator] = useState({
    name: 'Dra. Maria Meza',
    gender: 'F' // 'F' | 'M'
  });
  
  const university = "UNMSM — Lima, Perú";

  // Estilos dinámicos por grado
  const gradeStyles = {
    'R1': { border: 'border-rose-200', bg: 'bg-rose-50', text: 'text-rose-600', dot: 'bg-rose-500' },
    'R2': { border: 'border-amber-200', bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
    'R3': { border: 'border-emerald-200', bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-500' },
    'R4': { border: 'border-indigo-200', bg: 'bg-indigo-50', text: 'text-indigo-600', dot: 'bg-indigo-500' },
    'R5': { border: 'border-violet-200', bg: 'bg-violet-50', text: 'text-violet-600', dot: 'bg-violet-500' },
  };

  // Cálculo de Residentes por Grado (R1-R5)
  const getResidentCountByGrade = (grade) => data.filter(r => r.grade === grade).length;

  const filteredData = data.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAction = (action, resident) => {
    setActiveMenu(null);
    if (action === 'ficha') {
      setSelectedResidentForProfile({
        ...resident,
        email: "residente.ejemplo@incn.gob.pe",
        phone: "+51 987 654 321",
        dni: "12345678",
        cmp: "12345-RE",
        rne: "098765",
        university: "UNMSM",
        admissionDate: "01/06/2023",
        birthDate: "15/03/1995"
      });
    } else if (action === 'rotaciones') {
      setSelectedResidentForRotation({
        ...resident,
        uni: "UNMSM" // Aseguramos el contexto de universidad para las reglas DnD
      });
    } else if (action === 'eliminar') {
      if (window.confirm(`¿Estás seguro de que deseas eliminar a ${resident.name}?`)) {
        setData(prev => prev.filter(r => r.id !== resident.id));
      }
    }
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header de Sección */}
        <div className="p-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none mb-6">
                {coordinator.gender === 'F' ? 'Bienvenida' : 'Bienvenido'}, <span className="text-primary italic">{coordinator.name}</span>
              </h1>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <button 
                  onClick={() => navigate('/coordinacion/registro')}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">person_add</span>
                  Nuevo Residente
                </button>
                <button 
                  onClick={() => navigate('/coordinacion/tutores')}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">school</span>
                  Tutores
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-4 w-full md:w-auto bg-slate-50 dark:bg-slate-800/50 p-4 px-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:bg-white dark:hover:bg-slate-800">
               <div className="text-right hidden sm:block">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Convenio Universitario</p>
                  <p className="text-xs font-black text-primary uppercase italic leading-tight">Universidad Nacional Mayor <br/> de San Marcos</p>
               </div>
               <div className="size-14 rounded-2xl bg-white dark:bg-slate-900 p-2 shadow-inner flex items-center justify-center overflow-hidden border border-slate-100 dark:border-slate-800">
                  <span className="material-symbols-outlined text-4xl text-primary opacity-20">school</span>
               </div>
            </div>
            </div>
          </div>

        </div>

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <>
            {/* KPIs Rápidos */}
            <div className="flex flex-wrap items-center gap-4 p-8 pb-0">
               {/* Tarjeta de Residentes a Cargo */}
               <div className="bg-white dark:bg-slate-900 p-6 pr-10 rounded-3xl border-l-[6px] border-primary shadow-xl flex items-center gap-5 group hover:shadow-2xl transition-all">
                  <div className="size-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">groups_3</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">Residentes a Cargo</p>
                    <span className="text-3xl font-black text-slate-900 dark:text-white leading-none">{data.length}</span>
                  </div>
               </div>

               {/* Separador visual */}
               <div className="h-10 w-px bg-slate-200 dark:bg-slate-800 mx-2 hidden md:block"></div>

               {/* Desglose por Grado (R1 al R5) */}
               <div className="flex items-center gap-3">
                 {['R1', 'R2', 'R3', 'R4', 'R5'].map((grade) => (
                   <div key={grade} className={`px-6 py-4 rounded-xl border flex flex-col items-center gap-1.5 transition-all hover:scale-105 min-w-[75px] shadow-sm ${gradeStyles[grade].bg} ${gradeStyles[grade].border}`}>
                      <div className="flex items-center gap-1.5">
                        <div className={`size-1.5 rounded-full ${gradeStyles[grade].dot}`}></div>
                        <span className={`text-[11px] font-black uppercase tracking-widest ${gradeStyles[grade].text}`}>{grade}</span>
                      </div>
                      <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">{getResidentCountByGrade(grade)}</span>
                   </div>
                 ))}
               </div>
            </div>

            {/* Contenido Principal: Tabla */}
            <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tighter italic">Listado de Seguimiento</h2>
                  <div className="relative w-full md:w-80">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg">search</span>
                    <input 
                      type="text" 
                      placeholder="Buscar residente..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                        <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Residente</th>
                        <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Grado</th>
                        <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Servicio Actual</th>
                        <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Calificación</th>
                        <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Estado</th>
                        <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredData.map((res, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/10 transition-colors">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs">
                                 {res.name.split(',')[0].charAt(3)}{res.name.split(',')[1].trim().charAt(0)}
                              </div>
                              <div>
                                <p className="text-sm font-black text-slate-900 dark:text-white leading-tight uppercase italic">{res.name}</p>
                                <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mt-0.5">{res.specialty}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-black rounded-lg uppercase">{res.grade}</span>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{res.area}</p>
                            <p className="text-[9px] text-slate-400 uppercase mt-1">Sede Central - INCN</p>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <span className="text-base font-black text-primary">{res.score}</span>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <span className={`px-2 py-1 text-[9px] font-black uppercase rounded-lg shadow-sm ${
                              res.status === 'Sobresaliente' ? 'bg-emerald-500 text-white' : 
                              res.status === 'Excelente' ? 'bg-primary text-white' : 
                              res.status === 'Promedio' ? 'bg-amber-500 text-white' : 'bg-slate-400 text-white'
                            }`}>
                              {res.status}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-right relative">
                            <button 
                              onClick={() => setActiveMenu(activeMenu === idx ? null : idx)}
                              className={`p-2 rounded-lg transition-all ${activeMenu === idx ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                            >
                              <span className="material-symbols-outlined text-lg">more_vert</span>
                            </button>

                            {activeMenu === idx && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={() => setActiveMenu(null)}
                                ></div>
                                <div className="absolute right-14 top-5 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-20 py-2 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                                  <button 
                                    onClick={() => handleAction('ficha', res)}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] font-black text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors uppercase tracking-widest"
                                  >
                                    <span className="material-symbols-outlined text-base">person_search</span>
                                    Ficha de datos
                                  </button>
                                  <button 
                                    onClick={() => handleAction('rotaciones', res)}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] font-black text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors uppercase tracking-widest"
                                  >
                                    <span className="material-symbols-outlined text-base">sync_alt</span>
                                    Rotaciones
                                  </button>
                                  <div className="h-px bg-slate-100 dark:bg-slate-800 my-1"></div>
                                  <button 
                                    onClick={() => handleAction('eliminar', res)}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] font-black text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors uppercase tracking-widest"
                                  >
                                    <span className="material-symbols-outlined text-base">delete_sweep</span>
                                    Eliminar residente
                                  </button>
                                </div>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {filteredData.length === 0 && (
                  <div className="p-20 text-center">
                    <span className="material-symbols-outlined text-5xl text-slate-200 mb-4">search_off</span>
                    <p className="text-slate-400 text-sm font-bold">No se encontraron residentes con ese criterio.</p>
                  </div>
                )}
              </div>
            </div>
          </>
        </main>
        {/* Modal de Plan de Rotación */}
        {selectedResidentForRotation && (
          <div 
            ref={modalRef}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          >
            <div className={`bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 ${isFullScreen ? 'w-full h-full rounded-none' : 'w-[95vw] h-[95vh]'}`}>
              {/* Header del Modal */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20 italic">
                    {selectedResidentForRotation.name.split(',')[0].charAt(3)}{selectedResidentForRotation.name.split(',')[1].trim().charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight uppercase italic">{selectedResidentForRotation.name}</h2>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">UNMSM — {selectedResidentForRotation.specialty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                        if (!document.fullscreenElement) {
                            modalRef.current.requestFullscreen();
                            setIsFullScreen(true);
                        } else {
                            document.exitFullscreen();
                            setIsFullScreen(false);
                        }
                    }}
                    className="size-10 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
                  >
                    <span className="material-symbols-outlined">{isFullScreen ? 'fullscreen_exit' : 'fullscreen'}</span>
                  </button>
                  <button 
                    onClick={() => setSelectedResidentForRotation(null)}
                    className="size-10 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all font-black"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              </div>

              {/* Contenido: Dashboard DND */}
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50 dark:bg-slate-950">
                <div className="max-w-7xl mx-auto">
                    <ResidenciaDashboard resident={selectedResidentForRotation} />
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Modal de Ficha de Datos (Perfil) */}
        {selectedResidentForProfile && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-[1.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 relative max-h-[90vh]">
              
              {/* Botón de Cerrar (Reposicionado) */}
              <button 
                onClick={() => setSelectedResidentForProfile(null)}
                className="absolute top-4 right-4 z-[120] size-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-white transition-all backdrop-blur-md border border-white/20"
              >
                <span className="material-symbols-outlined text-sm font-black">close</span>
              </button>

              {/* Header con diseño premium */}
              <div className="relative h-28 bg-primary overflow-hidden shrink-0">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:20px_20px]"></div>
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent"></div>
              </div>

              {/* Contenedor de Avatar y Título principal */}
              <div className="px-8 pb-4 -mt-16 flex flex-col md:flex-row items-center md:items-end gap-6 relative z-10">
                <div className="size-32 rounded-3xl bg-white dark:bg-slate-800 p-2 shadow-2xl border border-slate-100 dark:border-slate-800">
                  <div className="size-full rounded-2xl bg-primary flex items-center justify-center text-white font-black text-3xl italic shadow-inner">
                    {selectedResidentForProfile.name.split(',')[0].charAt(3)}{selectedResidentForProfile.name.split(',')[1].trim().charAt(0)}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left pb-2">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white leading-tight uppercase italic tracking-tighter">{selectedResidentForProfile.name}</h2>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-2">
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                      {selectedResidentForProfile.specialty}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest italic bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-800">
                      Nivel {selectedResidentForProfile.grade}
                    </span>
                  </div>
                </div>
              </div>

              {/* Cuerpo del Modal: Datos en Grid */}
              <div className="p-8 overflow-y-auto no-scrollbar grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-slate-900">
                
                {/* Columna: Información Personal */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-slate-50 dark:border-slate-800 pb-3">
                    <span className="material-symbols-outlined text-primary text-xl">person_outline</span>
                    <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Información Personal</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">DNI / Documento</p>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{selectedResidentForProfile.dni}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Fecha de Nacimiento</p>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{selectedResidentForProfile.birthDate}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">Contacto Directo</p>
                      <span className="material-symbols-outlined text-xs text-primary animate-pulse">mail</span>
                    </div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{selectedResidentForProfile.email}</p>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{selectedResidentForProfile.phone}</p>
                  </div>
                </div>

                {/* Columna: Información Académica */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-slate-50 dark:border-slate-800 pb-3">
                    <span className="material-symbols-outlined text-primary text-xl">school</span>
                    <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Información Académica</h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
                    <span className="material-symbols-outlined absolute -right-3 -bottom-3 text-6xl opacity-5 group-hover:scale-110 transition-transform">workspace_premium</span>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Universidad de Convenio</p>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">{selectedResidentForProfile.university}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Colegiatura (CMP)</p>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{selectedResidentForProfile.cmp}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">RNE Especialidad</p>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{selectedResidentForProfile.rne}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-[9px] font-black text-primary uppercase tracking-widest italic">Situación Actual</p>
                      <span className="text-[10px] font-black text-primary px-2 py-0.5 bg-primary/10 rounded">ACTIVO</span>
                    </div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase leading-relaxed">
                      INGRESO: {selectedResidentForProfile.admissionDate} <br />
                      SERVICIO: {selectedResidentForProfile.area}
                    </p>
                  </div>
                </div>

              </div>

              {/* Footer con acciones */}
              <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                <button 
                  onClick={() => setSelectedResidentForProfile(null)}
                  className="px-8 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all"
                >
                  Cerrar Ficha
                </button>
                <button className="px-8 py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">print</span> Imprimir Ficha
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};


// Datos Mock para la vista de Coordinación
const coordinationData = [
  { id: '1', name: 'Dr. Quispe Ortiz, Arnaldo', specialty: 'Neurología', grade: 'R1', area: 'Epilepsia', score: 18.5, status: 'Sobresaliente' },
  { id: '2', name: 'Dra. Méndez Riva, Lucía', specialty: 'Neurología', grade: 'R2', area: 'Vascular', score: 17.2, status: 'Excelente' },
  { id: '3', name: 'Dr. Tello Mendoza, Carlos', specialty: 'Neuropediatría', grade: 'R2', area: 'Neurofisiología', score: 14.8, status: 'Promedio' },
  { id: '4', name: 'Dra. Paz Soldán, Elena', specialty: 'Neurocirugía', grade: 'R4', area: 'Neurooncología', score: 12.5, status: 'Regular' },
  { id: '5', name: 'Dr. Palma Vera, Ricardo', specialty: 'Neurocirugía', grade: 'R5', area: 'Columna', score: 19.1, status: 'Sobresaliente' }
];

export default CoordinacionControl;
