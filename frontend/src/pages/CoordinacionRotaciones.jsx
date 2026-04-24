import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * CoordinacionRotaciones.jsx
 * Gestión de cronogramas y solicitudes de cambio de rotación.
 */
const CoordinacionRotaciones = () => {
  const [university] = useState('UNMSM');

  const rotations = [
    { period: 'Feb 2024 - May 2024', phase: 'Actual', title: 'Neuro-Oncología Avanzada', residents: 14, status: 'En curso', color: 'border-primary' },
    { period: 'Jun 2024 - Sep 2024', phase: 'Próxima', title: 'Manejo de Ictus Emergente', residents: 10, status: 'Planificado', color: 'border-slate-300' },
    { period: 'Oct 2024 - Ene 2025', phase: 'Futura', title: 'Neurofisiología Clínica', residents: 12, status: 'Pendiente', color: 'border-slate-200' },
  ];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header */}
        <div className="p-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 text-[10px] font-black uppercase tracking-tighter">Planes de Rotación</span>
                <span className="text-slate-400 text-xs font-bold">•</span>
                <span className="text-slate-500 text-xs font-bold">{university}</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
                Gestión de Cronogramas
              </h1>
              <p className="text-slate-500 text-sm mt-2 font-medium">Planificación y seguimiento de campos clínicos por periodo académico.</p>
            </div>
            
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
              <span className="material-symbols-outlined text-lg">add_task</span> Solicitar Cambio de Rotación
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto no-scrollbar">
          
          {/* Columna Izquierda: Timeline */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter italic">Línea de Tiempo Académica</h2>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Ciclo 2024-I / 2024-II</span>
              </div>

              <div className="relative space-y-12">
                {/* Línea central */}
                <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800"></div>

                {rotations.map((rot, i) => (
                  <div key={i} className="relative pl-16 group">
                    {/* Punto */}
                    <div className={`absolute left-4.5 top-1.5 size-3.5 rounded-full ring-4 ring-white dark:ring-slate-900 transition-all group-hover:scale-125 ${
                      rot.phase === 'Actual' ? 'bg-primary animate-pulse' : 'bg-slate-300 dark:bg-slate-700'
                    }`}></div>

                    <div className={`bg-slate-50/50 dark:bg-slate-800/30 p-6 rounded-3xl border-l-[6px] ${rot.color} transition-all hover:bg-white dark:hover:bg-slate-800/50 hover:shadow-lg`}>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{rot.period}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                          rot.phase === 'Actual' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                        }`}>
                          Fase {rot.phase}
                        </span>
                      </div>
                      <h4 className="text-base font-black text-slate-900 dark:text-white mb-2 leading-tight uppercase italic">{rot.title}</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">Planificación detallada de rotación clínica en servicios de alta especialidad coordinada con jefatura del INCN.</p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex -space-x-2">
                          {[1,2,3].map(n => (
                            <div key={n} className="size-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase tracking-tighter">R{n}</div>
                          ))}
                          <div className="size-8 rounded-full border-2 border-white dark:border-slate-900 bg-primary/10 flex items-center justify-center text-[8px] font-black text-primary">+{rot.residents - 3}</div>
                        </div>
                        <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline flex items-center gap-1">
                          Ver lista asignada <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Resumen de Vacantes y Alertas */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-6 italic">Estado de Vacantes 2024</h3>
              <div className="space-y-6">
                {[
                  { label: 'Neurología', used: 32, total: 40, color: 'bg-primary' },
                  { label: 'Neurocirugía', used: 12, total: 15, color: 'bg-emerald-500' },
                  { label: 'Otras especialidades', used: 4, total: 10, color: 'bg-indigo-500' },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-slate-500">{item.label}</span>
                      <span className="text-slate-900 dark:text-white">{item.used} / {item.total}</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${(item.used / item.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-3 border border-primary/20 text-primary rounded-xl text-[10px] font-black tracking-widest uppercase hover:bg-primary/5 transition-all">
                Ver Detalle de Cupos
              </button>
            </div>

            <div className="bg-primary/5 dark:bg-primary/10 rounded-[2rem] p-8 border border-primary/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <span className="material-symbols-outlined text-6xl">campaign</span>
               </div>
               <h3 className="text-primary text-sm font-black uppercase tracking-widest mb-4 italic">Aviso de Docencia</h3>
               <p className="text-xs text-primary/70 font-medium leading-relaxed mb-6">La convocatoria para el registro de rotaciones externas del segundo semestre finaliza el 15 de mayo de 2024.</p>
               <button className="px-5 py-2 bg-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                 Revisar Circular
               </button>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default CoordinacionRotaciones;
