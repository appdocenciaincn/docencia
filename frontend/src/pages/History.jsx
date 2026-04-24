import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * Módulo de Historial de Acciones y Cambios (Auditoría).
 * Registra movimientos de residentes, cambios de rotación y ajustes de capacidad.
 * Adaptado a la estética institucional INCN (Rojo #9b1917).
 */
const History = () => {
  const [filterAction, setFilterAction] = useState('Todas las acciones');

  // Datos mock para el historial
  const historyLogs = [
    {
      id: 1,
      date: '18 Abr, 2024',
      time: '10:45 AM',
      responsible: 'Dr. Smith',
      role: 'Coordinador Docencia',
      initials: 'DS',
      action: 'Aprobación',
      category: 'success',
      description: 'Aprobado el cambio de rotación de Dr. Ricardo Pérez de Neurovasculares a Epilepsia.',
      linkText: 'Perfil Residente',
      linkIcon: 'person'
    },
    {
      id: 2,
      date: '17 Abr, 2024',
      time: '03:20 PM',
      responsible: 'Dra. Valdivia',
      role: 'Admisión Docente',
      initials: 'AV',
      action: 'Capacidad',
      category: 'info',
      description: 'Actualizado el límite de plazas en Neuroinmunología de 3 a 4 para el periodo Mayo-Junio.',
      linkText: 'Doc. Sustento',
      linkIcon: 'description'
    },
    {
      id: 3,
      date: '17 Abr, 2024',
      time: '09:12 AM',
      responsible: 'Sistema',
      role: 'Procesamiento Automático',
      initials: 'SYS',
      action: 'Asignación',
      category: 'neutral',
      description: 'Asignación masiva de 12 residentes R1 al servicio de Neurología General.',
      linkText: 'Ver Lista',
      linkIcon: 'list_alt'
    },
    {
      id: 4,
      date: '16 Abr, 2024',
      time: '05:55 PM',
      responsible: 'Dr. Smith',
      role: 'Coordinador Docencia',
      initials: 'DS',
      action: 'Modificación',
      category: 'warning',
      description: 'Modificación de fecha de término para la rotación de Dra. Maria Espinoza por licencia médica.',
      linkText: 'Ver Trámite',
      linkIcon: 'edit_document'
    },
    {
      id: 5,
      date: '15 Abr, 2024',
      time: '11:05 AM',
      responsible: 'Dra. Valdivia',
      role: 'Admisión Docente',
      initials: 'AV',
      action: 'Rechazo',
      category: 'error',
      description: 'Rechazada solicitud de rotación externa de la Universidad Nacional por falta de convenio vigente.',
      linkText: 'Ver Motivo',
      linkIcon: 'cancel'
    }
  ];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        
        {/* Header de Módulo */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-6 shrink-0 shadow-sm z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="flex flex-col gap-1">
              <nav className="flex gap-1 mb-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">SISTEMA</span>
                <span className="text-[9px] font-bold text-slate-300 mx-2">/</span>
                <span className="text-[9px] font-bold text-primary uppercase tracking-widest">HISTORIAL DE CAMBIOS</span>
              </nav>
              <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none">Auditoría de Acciones</h1>
              <p className="text-[11px] text-slate-500 font-medium">Registro detallado de movimientos conforme a la normativa de docencia INCN.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-slate-50 shadow-sm">
                <span className="material-symbols-outlined text-[18px]">print</span>
                Imprimir
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-[11px] font-black uppercase tracking-widest transition-all hover:scale-[1.02] shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-[18px]">download</span>
                Exportar CSV
              </button>
            </div>
          </div>
        </div>

        {/* Contenido Principal */}
        <main className="flex-1 overflow-hidden flex flex-col lg:flex-row p-8 gap-8">
          
          {/* Sidebar de Filtros y Resumen */}
          <aside className="w-full lg:w-72 shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-1">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-[10px] font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-primary text-xl">filter_alt</span>
                Filtros Avanzados
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">Tipo de Acción</label>
                  <select 
                    value={filterAction}
                    onChange={(e) => setFilterAction(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-primary/20 outline-none font-medium text-slate-700 dark:text-slate-300"
                  >
                    <option>Todas las acciones</option>
                    <option>Aprobación de Cambio</option>
                    <option>Actualización de Límite</option>
                    <option>Asignación de Residente</option>
                    <option>Baja de Rotación</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">Subespecialidad</label>
                  <select className="w-full text-xs bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-primary/20 outline-none font-medium text-slate-700 dark:text-slate-300">
                    <option>Todos los servicios</option>
                    <option>Epilepsia</option>
                    <option>Neurovasculares</option>
                    <option>Neuroinmunología</option>
                    <option>Neurocirugía</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">Rango de Fecha</label>
                  <div className="space-y-2">
                    <input type="date" className="w-full text-[10px] bg-slate-50 dark:bg-slate-800 border-none rounded-lg px-3 py-2 outline-none text-slate-600 dark:text-slate-400" />
                    <input type="date" className="w-full text-[10px] bg-slate-50 dark:bg-slate-800 border-none rounded-lg px-3 py-2 outline-none text-slate-600 dark:text-slate-400" />
                  </div>
                </div>
              </div>

              <button className="w-full mt-8 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-500 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                Limpiar Filtros
              </button>
            </div>

            {/* Card de Resumen */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-6 relative z-10">Resumen Semanal</p>
              
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-300">Cambios aprobados</span>
                  <span className="text-xl font-black tracking-tighter">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-300">Capacidad ajustada</span>
                  <span className="text-xl font-black tracking-tighter">08</span>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-slate-800 relative z-10">
                <div className="flex items-center gap-2 text-green-400 text-[10px] font-black uppercase italic tracking-widest">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>
                  +12% vs semana anterior
                </div>
              </div>
            </div>
          </aside>

          {/* Tabla de Historial */}
          <section className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
            <div className="overflow-x-auto flex-1 custom-scrollbar">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead className="sticky top-0 z-10 bg-slate-50/90 dark:bg-slate-800/90 backdrop-blur-md">
                  <tr>
                    <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Fecha y Hora</th>
                    <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Responsable</th>
                    <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Acción</th>
                    <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Descripción / Detalles</th>
                    <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right">Vinculado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {historyLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="text-xs font-black text-slate-800 dark:text-slate-200">{log.date}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{log.time}</div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className={`size-9 rounded-xl flex items-center justify-center text-xs font-black shadow-sm ${
                            log.initials === 'SYS' ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' : 'bg-primary/10 text-primary'
                          }`}>
                            {log.initials}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors leading-tight">{log.responsible}</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{log.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest border ${
                          log.category === 'success' ? 'bg-green-50 text-green-600 border-green-100' :
                          log.category === 'info'    ? 'bg-blue-50 text-blue-600 border-blue-100' :
                          log.category === 'warning' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                          log.category === 'error'   ? 'bg-red-50 text-red-600 border-red-100' :
                          'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm font-medium">
                          {log.description}
                        </p>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <a href="#" className="inline-flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-widest hover:underline decoration-primary/30 underline-offset-4">
                          <span className="material-symbols-outlined text-[16px]">{log.linkIcon}</span>
                          {log.linkText}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Mostrando <span className="text-slate-800 dark:text-white">1-5</span> de 142 registros</p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-400 cursor-not-allowed">Anterior</button>
                <button className="px-5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:bg-slate-100 shadow-sm transition-all">Siguiente</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
};

export default History;
