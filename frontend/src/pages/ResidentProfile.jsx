import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

/**
 * Perfil Detallado del Residente.
 * Muestra la línea de tiempo de rotaciones, cumplimiento académico y datos administrativos.
 */
const ResidentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 transition-all duration-300 overflow-hidden">
        
        {/* Sub-header con Breadcrumbs y acción de regreso */}
        <nav className="px-8 py-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shadow-sm transition-colors shrink-0">
          <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-400">
            <button onClick={() => navigate('/rotaciones')} className="hover:text-primary transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">arrow_back_ios</span> Rotaciones
            </button>
            <span>/</span>
            <span className="text-slate-900 dark:text-white">Perfil Académico</span>
          </div>
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] opacity-40">Expediente Médico {id || '0021'}</p>
        </nav>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            
            {/* Hero Section: Perfil */}
            <header className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
              <div className="relative z-10 shrink-0">
                <div className="size-32 rounded-3xl rotate-3 group-hover:rotate-0 transition-transform bg-primary p-1 shadow-2xl shadow-primary/20">
                  <div className="w-full h-full rounded-[20px] overflow-hidden bg-slate-200 border-2 border-white dark:border-slate-900">
                    <img alt="Residente" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG5Q41w1XYKMTZrBiI-YTEBBYjxHZrkP5Y5TzvYF0-6-TAC2s34cVuobnfEXj4DL1QtNIEDaJFXZgIU7zK48imHOR7h5UUDifqU8ltRBPSA51dwiuK4JAqg7ivYAUyHz6xgcQs5cyqeEJLmiUCLAotWKC11VddlbPhVncUGSelyLyMiTkA-xT_RDXVS9Fhj14yjB_1NMOY8CyEU8neT_yhdebLWpMwII457lVyUYqbH58BTQBGwrarFKAhzelR1hmd4TmTa60E5p2R" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 size-8 bg-emerald-500 border-4 border-white dark:border-slate-900 rounded-full shadow-lg"></div>
              </div>

              <div className="flex-1 z-10 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4 justify-center md:justify-start">
                  <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Dr. Ricardo Palma Espinoza</h1>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/20">Segundo Año (R2)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-slate-500 font-bold text-xs uppercase tracking-tighter">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">medical_information</span>
                    Especialidad: Neurología
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">badge</span>
                    CMP: 12345-RE
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">apartment</span>
                    Procedencia: UNMSM
                  </div>
                </div>
              </div>

              <div className="shrink-0 z-10 w-full md:w-auto">
                <button className="w-full bg-primary text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                  <span className="material-symbols-outlined text-sm">download</span> Descargar Historial
                </button>
              </div>
              
              {/* Decoración de fondo */}
              <div className="absolute -top-24 -right-24 w-60 h-60 bg-primary/5 rounded-full blur-3xl opacity-50"></div>
            </header>

            {/* Grid Principal: Línea de Tiempo y Tablas */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              <div className="lg:col-span-3 space-y-8">
                
                {/* Visual Timeline Section */}
                <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-x-auto">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">timeline</span>
                      Plan de Residencia Mensual (2023 - 2026)
                    </h3>
                    <div className="flex flex-wrap gap-4 text-[9px] font-black uppercase tracking-widest">
                      <div className="flex items-center gap-2 text-slate-400">
                        <div className="size-2.5 bg-blue-500/80 rounded-sm shadow-sm"></div> Completado
                      </div>
                      <div className="flex items-center gap-2 text-primary">
                        <div className="size-2.5 bg-primary rounded-sm shadow-md animate-pulse"></div> Rotando Ahora
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <div className="size-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm"></div> Pendiente
                      </div>
                    </div>
                  </div>

                  {/* Header de Meses */}
                  <div className="min-w-[800px] mb-6 px-1">
                    <div className="grid grid-cols-12 gap-1 text-[9px] font-black text-slate-400 text-center uppercase tracking-widest">
                      {['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'].map(m => (
                        <div key={m}>{m}</div>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-[800px] space-y-10">
                    
                    {/* Año R1 (2023) - 12 meses completados con bloques de 1 y 2 meses */}
                    <div className="group">
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] group-hover:text-primary transition-colors mb-3">Año Académico 2023 (R1)</p>
                      <div className="grid grid-cols-12 gap-1.5 h-14 p-1 bg-slate-50/50 dark:bg-slate-800/10 rounded-2xl border border-slate-100 dark:border-slate-800/50">
                        <div className="col-span-2 bg-blue-500/80 text-white flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center shadow-lg shadow-blue-500/10" title="Enero-Febrero">Epilepsia</div>
                        <div className="col-span-2 bg-blue-500/70 text-white flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center" title="Marzo-Abril">Vascular</div>
                        <div className="col-span-1 bg-blue-500/60 text-white flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center" title="Mayo">EEG</div>
                        <div className="col-span-2 bg-blue-500/50 text-white flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center" title="Junio-Julio">Intensivos</div>
                        <div className="col-span-2 bg-blue-500/40 text-white flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center" title="Agosto-Septiembre">Movimientos</div>
                        <div className="col-span-1 bg-blue-500/30 text-blue-700 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center" title="Octubre">Cefalea</div>
                        <div className="col-span-2 bg-blue-500/20 text-blue-800 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center border border-blue-500/10" title="Noviembre-Diciembre">Sueño</div>
                      </div>
                    </div>

                    {/* Año R2 (2024) - Actual con bloques cortos */}
                    <div className="group">
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] group-hover:text-primary transition-colors mb-3">Año Académico 2024 (R2)</p>
                      <div className="grid grid-cols-12 gap-1.5 h-16 p-1 bg-slate-50/50 dark:bg-slate-800/10 rounded-2xl border border-slate-100 dark:border-slate-800/50 relative">
                        {/* Marcador de Mes Actual (Mayo/Junio) */}
                        <div className="absolute top-0 bottom-0 left-[41.6%] w-0.5 bg-primary/30 z-10 before:content-[''] before:absolute before:top-[-4px] before:left-[-2px] before:size-1.5 before:bg-primary before:rotate-45 shadow-[0_0_10px_rgba(155,25,23,0.3)]"></div>

                        <div className="col-span-2 bg-blue-500/20 text-blue-500 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center border border-blue-500/10" title="Enero-Febrero">Neuromet.</div>
                        <div className="col-span-2 bg-blue-500/15 text-blue-400 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center border border-blue-500/10" title="Marzo-Abril">General</div>
                        
                        {/* Rotación Actual (2 meses: Mayo-Junio) */}
                        <div className="col-span-2 bg-primary text-white flex flex-col items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-tighter text-center shadow-xl shadow-primary/30 relative overflow-hidden group/item">
                          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 animate-pulse"></div>
                          Infecto
                          <span className="opacity-70 text-[6px] mt-0.5 italic tracking-normal font-medium leading-none">R2</span>
                        </div>
                        
                        {/* Planificado futuro (bloques de 1 y 2 meses) */}
                        <div className="col-span-1 bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-100 dark:border-slate-800 text-slate-300 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-widest text-center">Rad.</div>
                        <div className="col-span-2 bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-100 dark:border-slate-800 text-slate-300 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-widest text-center">Vascular</div>
                        <div className="col-span-1 bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-100 dark:border-slate-800 text-slate-300 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-widest text-center">Fis.</div>
                        <div className="col-span-2 bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-100 dark:border-slate-800 text-slate-300 flex items-center justify-center rounded-xl text-[8px] font-black uppercase tracking-widest text-center">Neurof.</div>
                      </div>
                    </div>

                    {/* Año R3 (2025) - Bloques mensuales */}
                    <div className="group">
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] group-hover:text-primary transition-colors mb-3">Año Académico 2025 (R3)</p>
                      <div className="grid grid-cols-12 gap-1.5 h-14 p-1 bg-slate-50/50 dark:bg-slate-800/10 rounded-2xl border border-slate-100 dark:border-slate-800/50 opacity-60">
                        {['Pediát.', 'Ped. II', 'Interv.', 'Inter. II', 'Genet.', 'Gen II', 'Neurof.', 'Docen.', 'Elect.', 'Elect. II', 'Tesis', 'Final'].map((s, i) => (
                          <div key={i} className="col-span-1 bg-slate-100 dark:bg-slate-700/30 text-slate-400 flex items-center justify-center rounded-lg text-[7px] font-black uppercase tracking-tighter text-center leading-none">{s}</div>
                        ))}
                      </div>
                    </div>
                  </div>



                  <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <p className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-500 animate-ping"></span>
                      Estado de Tiempo: Sincronizado con Calendario Académico (12 Meses/Año)
                    </p>
                    <div className="flex gap-4">
                      <button className="hover:text-primary transition-colors underline underline-offset-4 decoration-primary/20">Modificar Plan Anual</button>
                    </div>
                  </div>
                </section>


                {/* Detalle Operativo Table */}
                <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
                  <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                    <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest">Historial Operativo de Rotación</h3>
                    <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Auditar Todo</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                          <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Módulo / Tutor</th>
                          <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Periodo</th>
                          <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Desempeño</th>
                          <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                        {profileData.rotations.map((rot, idx) => (
                          <tr key={idx} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="px-8 py-6">
                              <p className="text-sm font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors">{rot.area}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="material-symbols-outlined text-xs text-slate-300">school</span>
                                <span className="text-[10px] text-slate-400 font-bold uppercase">{rot.tutor}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">{rot.period}</p>
                              <p className="text-[9px] text-slate-400 font-black uppercase mt-1 tracking-tighter">Sede Principal</p>
                            </td>
                            <td className="px-8 py-6">
                              {rot.score ? (
                                <div className="flex items-center gap-3">
                                  <span className="text-lg font-black text-emerald-500">{rot.score}</span>
                                  <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500" style={{ width: `${(rot.score/20)*100}%` }}></div>
                                  </div>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-300 italic font-medium uppercase tracking-widest">Evaluando...</span>
                              )}
                            </td>
                            <td className="px-8 py-6">
                              <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black tracking-[0.1em] uppercase ${rot.statusColor}`}>
                                {rot.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              {/* Sidebar: Estadísticas y Registro */}
              <div className="lg:col-span-1 space-y-8">
                
                {/* Score Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-white relative overflow-hidden group shadow-2xl shadow-slate-900/40">
                  <div className="relative z-10">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-8">Resumen de Progreso</h3>
                    <div className="flex items-end justify-between mb-4">
                      <p className="text-5xl font-black italic tracking-tighter">38%</p>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-primary-light text-emerald-400">EN FECHA</p>
                        <p className="text-[10px] font-black opacity-30">CUMPLIMIENTO</p>
                      </div>
                    </div>
                    <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden mb-10 shadow-inner">
                      <div className="h-full bg-gradient-to-r from-primary to-emerald-500 rounded-full shadow-[0_0_15px_rgba(155,25,23,0.5)]" style={{ width: '38%' }}></div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[8px] font-black uppercase text-slate-500 tracking-widest mb-1">Rotado</p>
                        <p className="text-lg font-black italic">14<span className="text-[10px] ml-1 opacity-50 not-italic uppercase">Meses</span></p>
                      </div>
                      <div>
                        <p className="text-[8px] font-black uppercase text-slate-500 tracking-widest mb-1">Pendiente</p>
                        <p className="text-lg font-black italic">22<span className="text-[10px] ml-1 opacity-50 not-italic uppercase">Meses</span></p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -left-10 -bottom-10 size-40 bg-primary/10 rounded-full blur-3xl opacity-30 group-hover:scale-150 transition-transform duration-1000"></div>
                </div>

                {/* Academic Record Tag */}
                <div className="bg-emerald-500 rounded-3xl p-8 text-white shadow-xl shadow-emerald-500/30 flex flex-col justify-between h-56 relative overflow-hidden group">
                  <div className="z-10 flex justify-between items-start">
                    <span className="material-symbols-outlined text-4xl opacity-50" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">VIGENTE</span>
                  </div>
                  <div className="z-10">
                    <h4 className="text-xl font-black tracking-tight leading-tight mb-2 italic">Estado Académico: APTO</h4>
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] border-t border-white/20 pt-4 mt-2 mb-4">Registro INCN-2024</p>
                    <ul className="text-[9px] font-black uppercase tracking-widest space-y-2 opacity-80">
                      <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[12px]">done</span> R1 Completado</li>
                      <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[12px]">done</span> Horas Guardia OK</li>
                    </ul>
                  </div>
                  <div className="absolute -right-10 -top-10 size-40 bg-white/20 rounded-full blur-3xl group-hover:translate-x-10 transition-transform duration-1000"></div>
                </div>

                {/* Acciones de Auditoría */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-50 dark:border-slate-800 pb-4">Gestión Administrativa</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Modificar Rotación', icon: 'edit_calendar' },
                      { label: 'Emitir Constancia', icon: 'verified' },
                      { label: 'Notificar Incidencia', icon: 'warning' },
                    ].map((btn, i) => (
                      <button key={i} className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-all group">
                        <span className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary text-xl">{btn.icon}</span>
                          {btn.label}
                        </span>
                        <span className="material-symbols-outlined text-slate-300 group-hover:translate-x-1 transition-transform">chevron_right</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </main>
      </div>
    </Layout>
  );
};

// Datos Mock para el perfil del residente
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

export default ResidentProfile;
