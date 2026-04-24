import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * Módulo de Configuración del Sistema INCN.
 * Permite gestionar la capacidad de las salas (cupos) y los usuarios de la plataforma.
 * Incluye una interfaz de pestañas (Tabs) para cambiar entre configuraciones.
 */
const Settings = () => {
  const [activeTab, setActiveTab] = useState('cupos'); // 'cupos', 'usuarios' o 'universidades'
  const [selectedUni, setSelectedUni] = useState(null); // Para el panel lateral de curricula
  const [curriculumYear, setCurriculumYear] = useState('R1');

  // --- MOCK DATA PARA CUPOS ---
  const specialtyQuotas = [
    { area: 'Epilepsia', location: 'Pabellón Central - Piso 3', max: 4, min: 1, demand: 'Alta', status: true },
    { area: 'Neurovasculares', location: 'Unidad de Stroke - Piso 2', max: 6, min: 2, demand: 'Normal', status: true },
    { area: 'Mov. Involuntarios', location: 'Consultorios Externos', max: 3, min: 1, demand: 'Baja', status: false },
    { area: 'Neuroinmunología', location: 'Investigación Especializada', max: 2, min: 1, demand: 'Normal', status: true },
  ];

  // --- MOCK DATA PARA USUARIOS ---
  const usersList = [
    { name: 'Dr. Ricardo Palma', email: 'rpalma@incn.gob.pe', role: 'Administrador', status: 'Activo', initials: 'RP' },
    { name: 'Dra. Ana Torres', email: 'atorres@incn.gob.pe', role: 'Docencia', status: 'Activo', initials: 'AT' },
    { name: 'Dr. Luis Guerra', email: 'lguerra@incn.gob.pe', role: 'Coordinador', status: 'Inactivo', initials: 'LG' },
    { name: 'Dra. Elena Paz', email: 'epaz@incn.gob.pe', role: 'Residente', status: 'Activo', initials: 'EP' },
  ];

  // --- MOCK DATA PARA UNIVERSIDADES ---
  const universitiesList = [
    { id: 1, name: 'Universidad Nacional Mayor de San Marcos', acronym: 'UNMSM', residents: 45, status: 'Convenio Activo' },
    { id: 2, name: 'Universidad Peruana Cayetano Heredia', acronym: 'UPCH', residents: 32, status: 'Convenio Activo' },
    { id: 3, name: 'Universidad de San Martín de Porres', acronym: 'USMP', residents: 18, status: 'Suspendido' },
    { id: 4, name: 'Universidad Nacional Federico Villarreal', acronym: 'UNFV', residents: 24, status: 'Convenio Activo' },
  ];

  const mockCurriculum = [
    { name: 'Neurología General', months: 4 },
    { name: 'Neurofisiología', months: 2 },
    { name: 'Neurocirugía Básica', months: 1 },
    { name: 'Emergencias Neurológicas', months: 3 },
  ];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        
        {/* Header de Módulo */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-6 shrink-0 shadow-sm z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none">Configuración del Sistema</h1>
              <p className="text-[11px] text-slate-500 font-medium pb-1">Administre los límites operativos, subespecialidades y permisos de usuarios.</p>
            </div>
            
            {/* TABS SELECTOR */}
            <div className="flex bg-slate-100/80 dark:bg-slate-800/80 p-1 rounded-xl">
              <button 
                onClick={() => setActiveTab('cupos')}
                className={`px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === 'cupos' 
                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Salas y Cupos
              </button>
              <button 
                onClick={() => setActiveTab('usuarios')}
                className={`px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === 'usuarios' 
                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Usuarios y Roles
              </button>
              <button 
                onClick={() => setActiveTab('universidades')}
                className={`px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === 'universidades' 
                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Universidades
              </button>
            </div>
          </div>
        </div>

        {/* CONTENIDO SEGÚN EL TAB ACTIVO */}
        <div className="flex-1 overflow-hidden p-8 flex flex-col xl:flex-row gap-8">
          
          {/* VISTA DE CUPOS */}
          {activeTab === 'cupos' && (
            <>
              <div className="flex-1 flex flex-col gap-6 overflow-hidden">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-80">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
                      <input 
                        className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border-none rounded-xl text-xs outline-none focus:ring-1 focus:ring-primary/20 transition-all font-medium" 
                        placeholder="Filtrar por área..." 
                        type="text"
                      />
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                      <span className="material-symbols-outlined text-[16px]">add_home_work</span>
                      Nueva Sala
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto flex-1 custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-50/50 dark:bg-slate-800/50 sticky top-0 z-10">
                        <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="px-6 py-4">Subespecialidad</th>
                          <th className="px-6 py-4">Capacidad Máx.</th>
                          <th className="px-6 py-4">Capacidad Mín.</th>
                          <th className="px-6 py-4">Status Demanda</th>
                          <th className="px-6 py-4 text-center">Activo</th>
                          <th className="px-6 py-4 text-right">Acción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {specialtyQuotas.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/30 transition-colors group">
                            <td className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-sm font-black text-slate-800 dark:text-white leading-tight group-hover:text-primary transition-colors">{item.area}</span>
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{item.location}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <input 
                                className="w-16 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs font-black text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-primary/20" 
                                type="number" 
                                defaultValue={item.max}
                              />
                            </td>
                            <td className="px-6 py-4">
                              <input 
                                className="w-16 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs font-black text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-primary/20" 
                                type="number" 
                                defaultValue={item.min}
                              />
                            </td>
                            <td className="px-6 py-4">
                              <div className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg w-fit ${
                                item.demand === 'Alta' ? 'text-orange-500 bg-orange-50 border border-orange-100' :
                                item.demand === 'Normal' ? 'text-primary bg-primary/5 border border-primary/10' :
                                'text-slate-500 bg-slate-50 border border-slate-100'
                              }`}>
                                <span className="material-symbols-outlined text-[14px]">
                                  {item.demand === 'Alta' ? 'trending_up' : 'equalizer'}
                                </span>
                                {item.demand}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input defaultChecked={item.status} className="sr-only peer" type="checkbox"/>
                                <div className="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                              </label>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-primary hover:underline text-[10px] font-black uppercase tracking-widest underline-offset-4 decoration-primary/30">
                                Ajustar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest pointer-events-none">
                    <span>Configuración Global: 12 subespecialidades</span>
                    <div className="flex gap-2">
                       <span className="material-symbols-outlined text-sm">info</span>
                       Los cambios requieren reinicio de cálculos de capacidad.
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Derecha - Resumen de Capacidad */}
              <aside className="w-full xl:w-80 shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-all"></div>
                  <h3 className="text-slate-800 dark:text-white font-black text-[11px] uppercase tracking-widest mb-6 flex items-center gap-2 relative z-10">
                    <span className="material-symbols-outlined text-primary text-xl">pie_chart</span>
                    Resumen Operativo
                  </h3>
                  
                  <div className="space-y-6 relative z-10">
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capacidad Instalada</span>
                        <span className="text-lg font-black text-slate-800 dark:text-white tracking-tighter">45 Plazas</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full shadow-sm" style={{ width: '70%' }}></div>
                      </div>
                      <p className="text-[9px] text-primary font-black uppercase tracking-widest mt-2 mt-3">32 Cupos asignados (70%)</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pb-2 pt-2 border-t border-slate-50 dark:border-slate-800">
                      <div className="bg-slate-50/80 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100/50 dark:border-slate-800 px-4">
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">Disponibles</p>
                        <p className="text-xl font-black text-slate-800 dark:text-white tracking-tighter">13</p>
                      </div>
                      <div className="bg-slate-50/80 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100/50 dark:border-slate-800 px-4">
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">En lista</p>
                        <p className="text-xl font-black text-orange-500 tracking-tighter">08</p>
                      </div>
                    </div>

                    <div className="p-4 bg-primary rounded-2xl shadow-xl shadow-primary/20 text-white relative overflow-hidden group/btn cursor-pointer active:scale-95 transition-all">
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">save</span>
                        Guardar Configuración
                      </h4>
                      <p className="text-[9px] text-white/70 font-bold uppercase mt-1">Aplica los cambios a toda la red INCN</p>
                    </div>
                  </div>
                </div>

              </aside>
            </>
          )}

          {/* VISTA DE USUARIOS */}
          {activeTab === 'usuarios' && (
            <>
              <div className="flex-1 flex flex-col gap-6 overflow-hidden">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-col md:flex-row gap-4 justify-between items-center px-6">
                    <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tighter">Personal Administrativo y Médico</h3>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                      <span className="material-symbols-outlined text-[16px]">person_add</span>
                      Nuevo Usuario
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto flex-1 custom-scrollbar">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50/50 dark:bg-slate-800/50 sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
                        <tr>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Nombre y Contacto</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Nivel de Acceso</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Estatus</th>
                          <th className="px-6 py-4 text-right text-[9px] font-black text-slate-400 uppercase tracking-widest">Gestión</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {usersList.map((user, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-xs font-black shadow-sm group-hover:scale-110 transition-transform">
                                  {user.initials}
                                </div>
                                <div>
                                  <p className="text-sm font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors">{user.name}</p>
                                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-none mt-1">{user.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50">
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                                user.status === 'Activo' 
                                  ? 'text-green-600 bg-green-50 border border-green-100' 
                                  : 'text-slate-400 bg-slate-50 border border-slate-100'
                              }`}>
                                <span className={`size-1.5 rounded-full ${user.status === 'Activo' ? 'bg-green-500' : 'bg-slate-400'}`}></span>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end gap-1">
                                <button className="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-primary/5">
                                  <span className="material-symbols-outlined text-[18px]">key</span>
                                </button>
                                <button className="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-primary/5">
                                  <span className="material-symbols-outlined text-[18px]">edit_note</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 shrink-0">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Directorio de Personal: 4 registros en pantalla</span>
                    <div className="flex gap-2">
                       <button className="px-5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:bg-slate-100 shadow-sm transition-all shadow-sm">Página Siguiente</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Derecha - Privilegios del Usuario Seleccionado */}
              <aside className="w-full xl:w-80 shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-7">
                  <div className="flex flex-col gap-1 mb-8">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tighter">Niveles de Privilegio</h2>
                      <span className="text-[9px] font-black text-primary px-2.5 py-1 bg-primary/10 rounded-full uppercase tracking-widest">Palma, R.</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Control granular de acceso</p>
                  </div>

                  <div className="space-y-7">
                    <div className="flex flex-col gap-5">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-50 dark:border-slate-800">Módulos de Sistema</p>
                      
                      {[
                        { label: 'Ver Reportes', desc: 'Acceso a analíticas y descargas' },
                        { label: 'Aprobar Cambios', desc: 'Validar solicitudes de residentes' },
                        { label: 'Editar Cupos', desc: 'Modificar plazas disponibles' },
                        { label: 'Gestión de Usuarios', desc: 'Crear y modificar cuentas' }
                      ].map((perm, idx) => (
                        <div key={idx} className="flex items-center justify-between group/item">
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-slate-700 dark:text-slate-200 group-hover/item:text-primary transition-colors leading-none">{perm.label}</span>
                            <span className="text-[10px] text-slate-400 font-bold leading-none mt-1.5">{perm.desc}</span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input defaultChecked className="sr-only peer" type="checkbox"/>
                            <div className="w-10 h-5 bg-slate-100 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                          </label>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-slate-800 pt-7">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Auditoría y Alertas</p>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input className="rounded size-4 border-slate-200 dark:border-slate-700 text-primary focus:ring-primary/20 bg-slate-50 dark:bg-slate-800 transition-colors" type="checkbox" defaultChecked />
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-800 transition-colors">Ver historial de logs</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input className="rounded size-4 border-slate-200 dark:border-slate-700 text-primary focus:ring-primary/20 bg-slate-50 dark:bg-slate-800 transition-colors" type="checkbox" />
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-800 transition-colors">Notificar por correo</span>
                      </label>
                    </div>

                    <button className="w-full mt-2 py-3.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                      Actualizar Privilegios
                    </button>
                  </div>
                </div>
              </aside>
            </>
          )}

          {/* VISTA DE UNIVERSIDADES */}
          {activeTab === 'universidades' && (
            <>
              <div className="flex-1 flex flex-col gap-6 overflow-hidden">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-col md:flex-row gap-4 justify-between items-center px-6">
                    <div className="flex flex-col">
                      <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tighter italic">Sedes con Convenio INCN</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">Configuración de programas y vacantes anuales</p>
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                      <span className="material-symbols-outlined text-[16px]">add_business</span>
                      Nueva Universidad
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto flex-1 custom-scrollbar">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50/50 dark:bg-slate-800/50 sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
                        <tr>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Sede</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Residentes</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Vacantes</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Estado</th>
                          <th className="px-6 py-4 text-right text-[9px] font-black text-slate-400 uppercase tracking-widest">Acción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {universitiesList.map((uni, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer" onClick={() => setSelectedUni(uni)}>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="size-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary text-[10px] font-black shadow-sm group-hover:bg-primary/10 transition-colors">
                                  {uni.acronym}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-sm font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors">{uni.name}</span>
                                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none mt-1 italic">Malla Curricular {curriculumYear}</span>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm font-black text-slate-700 dark:text-slate-300">{uni.residents} Asignados</span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-black text-slate-800 dark:text-white">{uni.vacancies || 12} Plazas</span>
                                <span className="text-[10px] text-emerald-500 font-black px-2 py-0.5 bg-emerald-50 rounded">LIBRES</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                                uni.status === 'Convenio Activo' 
                                  ? 'text-green-600 bg-green-50 border border-green-100' 
                                  : 'text-slate-400 bg-slate-50 border border-slate-100'
                              }`}>
                                <span className={`size-1.5 rounded-full ${uni.status === 'Convenio Activo' ? 'bg-green-500' : 'bg-slate-400'}`}></span>
                                {uni.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-primary hover:underline text-[10px] font-black uppercase tracking-widest underline-offset-4 decoration-primary/30">
                                Gestionar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Sidebar Derecha - Detalle Curricular */}
              <aside className="w-full xl:w-80 shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-7 h-full flex flex-col relative overflow-hidden">
                  {selectedUni ? (
                    <>
                      <div className="flex flex-col gap-1 mb-6 relative z-10">
                        <div className="flex items-center justify-between">
                          <h2 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tighter">Curricula Universitaria</h2>
                          <span className="text-[9px] font-black text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest">{selectedUni.acronym}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 italic tracking-tight">Reglas de validación para rotaciones</p>
                      </div>

                      <div className="flex bg-slate-100/50 dark:bg-slate-800 p-1.5 rounded-xl mb-6 relative z-10 border border-slate-200/20">
                        {['R1', 'R2', 'R3', 'R4', 'R5'].map(year => (
                          <button 
                            key={year}
                            onClick={() => setCurriculumYear(year)}
                            className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${
                              curriculumYear === year 
                                ? 'bg-white dark:bg-slate-700 text-primary shadow-md' 
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                            }`}
                          >
                            {year}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-4 flex-1 relative z-10">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-100 dark:border-slate-800 flex justify-between">
                          Cursos Obligatorios {curriculumYear}
                        </p>
                        
                        <div className="space-y-2">
                          {mockCurriculum.map((course, idx) => (
                            <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 group/course hover:border-primary/40 transition-all flex items-center justify-between shadow-sm">
                              <div className="flex flex-col">
                                <span className="text-[11px] font-black text-slate-700 dark:text-slate-200">{course.name}</span>
                                <div className="flex items-center gap-2 mt-0.5">
                                   <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] font-black rounded uppercase">{course.months} Meses</span>
                                </div>
                              </div>
                              <button className="size-7 rounded-xl text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all opacity-0 group-hover/course:opacity-100">
                                <span className="material-symbols-outlined text-[18px]">delete</span>
                              </button>
                            </div>
                          ))}
                        </div>

                        <button className="w-full py-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:border-primary/40 hover:text-primary transition-all flex items-center justify-center gap-2 mt-4 bg-slate-50/50 dark:bg-slate-900/30">
                          <span className="material-symbols-outlined text-[20px]">add_circle</span>
                          Añadir Curso
                        </button>
                      </div>

                      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 relative z-10">
                         <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Plazas Anuales</span>
                            <span className="text-sm font-black text-slate-800 dark:text-white tracking-tighter">{selectedUni.vacancies || 12} Vacantes</span>
                         </div>
                         <button className="w-full py-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                          Guardar {selectedUni.acronym}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 opacity-70">
                      <div className="size-20 rounded-3xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                        <span className="material-symbols-outlined text-[40px] text-slate-300">account_balance</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-tighter italic">Gestor de Curricula</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">Selecciona una sede en la tabla izquierda para visualizar su plan de estudios.</p>
                      </div>
                    </div>
                  )}
                  {/* Decoración pulsante de fondo */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 -z-10"></div>
                </div>
              </aside>
            </>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default Settings;
