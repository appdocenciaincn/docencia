import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * Vacations.jsx
 * Módulo de Gestión de Ausencias (Vacaciones y Licencias).
 * Visualización anual y filtrado por nivel académico.
 */
const Vacations = () => {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedMonth, setSelectedMonth] = useState('Febrero');
  const [selectedLevel, setSelectedLevel] = useState('Todos');

  // Datos de carga mensual
  const monthsData = [
    { name: 'Enero', absent: 12, load: 15, status: 'normal' },
    { name: 'Febrero', absent: 18, load: 25, status: 'high' },
    { name: 'Marzo', absent: 4, load: 4, status: 'low' },
    { name: 'Abril', absent: 15, load: 15, status: 'normal' },
    { name: 'Mayo', absent: 22, load: 30, status: 'high' },
    { name: 'Junio', absent: 8, load: 8, status: 'low' },
    { name: 'Julio', absent: 30, load: 45, status: 'critical' },
    { name: 'Agosto', absent: 12, load: 12, status: 'normal' },
    { name: 'Septiembre', absent: 10, load: 10, status: 'normal' },
    { name: 'Octubre', absent: 5, load: 5, status: 'low' },
    { name: 'Noviembre', absent: 2, load: 2, status: 'low' },
    { name: 'Diciembre', absent: 45, load: 60, status: 'critical' },
  ];

  // Datos de residentes ausentes (Mock con mayor detalle)
  const allAbsenteeData = {
    'Febrero': [
      { id: 1, name: 'Dr. Ricardo M. Alva', role: 'Epilepsia', level: 'R3', range: '01 Feb - 15 Feb', type: 'Vacaciones', institution: 'INCN' },
      { id: 2, name: 'Dra. Elena Santos', role: 'Neurovasculares', level: 'R2', range: '05 Feb - 10 Feb', type: 'Licencia Médica', institution: 'INCN' },
      { id: 3, name: 'Dr. Sergio Torres', role: 'Neuropediatría', level: 'R4', range: '15 Feb - 28 Feb', type: 'Vacaciones', institution: 'INCN' },
      { id: 4, name: 'Dra. Lucía Méndez', role: 'General', level: 'R1', range: '20 Feb - 22 Feb', type: 'Licencia', institution: 'Ext.' },
    ],
    'Enero': [
      { id: 5, name: 'Dr. Juan Pérez', role: 'Neurología', level: 'R2', range: '10 Ene - 20 Ene', type: 'Vacaciones', institution: 'INCN' },
      { id: 6, name: 'Dra. María García', role: 'Neurocirugía', level: 'R3', range: '01 Ene - 07 Ene', type: 'Licencia', institution: 'Ext.' },
    ],
    // Otros meses...
  };

  const currentAbsenteeList = (allAbsenteeData[selectedMonth] || []).filter(r => 
    selectedLevel === 'Todos' || r.level === selectedLevel
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'low': return 'bg-emerald-500';
      default: return 'bg-primary';
    }
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header Moderno con Breadcrumbs */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-6 shrink-0 shadow-sm z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-black uppercase tracking-tighter">Sistema</span>
                <span className="text-slate-300 text-xs font-bold">/</span>
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-tighter">Gestión Académica</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
                Gestión de Ausencias
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
               <button className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 shadow-sm hover:bg-slate-50 transition-all">
                 <span className="material-symbols-outlined text-lg">dashboard</span> Dashboard Anual
               </button>
               <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
                 <span className="material-symbols-outlined text-lg">add_circle</span> Nueva Solicitud
               </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden p-8 flex flex-col gap-8">
          {/* Filters & Summary Toolbar */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
            <div className="space-y-4 w-full lg:w-auto">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Periodo Académico</span>
                <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase italic leading-none">Disponibilidad del Personal</h2>
              </div>
              <div className="flex items-center gap-3">
                 <div className="flex bg-slate-200/50 dark:bg-slate-800 p-1 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-inner">
                    {['Todos', 'R1', 'R2', 'R3', 'R4'].map(level => (
                      <button 
                        key={level}
                        onClick={() => setSelectedLevel(level)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${
                          selectedLevel === level 
                            ? 'bg-white dark:bg-slate-700 text-primary shadow-md scale-105' 
                            : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                 </div>
                 <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-2"></div>
                 <select 
                   value={selectedYear}
                   onChange={(e) => setSelectedYear(e.target.value)}
                   className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-[11px] font-black uppercase text-slate-700 dark:text-slate-300 outline-none shadow-sm cursor-pointer"
                 >
                    <option value="2024">Ciclo 2024</option>
                    <option value="2025">Ciclo 2025</option>
                 </select>
              </div>
            </div>

            <div className="flex gap-4 w-full lg:w-auto overflow-x-auto pb-2 no-scrollbar">
               {[
                 { label: 'En Vacaciones', val: '12', color: 'text-primary' },
                 { label: 'Licencias Médicas', val: '04', color: 'text-teal-500' },
                 { label: 'Permisos Especiales', val: '02', color: 'text-amber-500' }
               ].map(stat => (
                 <div key={stat.label} className="flex-1 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm min-w-[140px]">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className={`text-2xl font-black ${stat.color} tracking-tighter`}>{stat.val}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Main Layout: Month Grid + Detail Sidebar */}
          <div className="flex-1 flex flex-col xl:flex-row gap-8 overflow-hidden">
            {/* 12 Months Grid */}
            <div className="flex-1 overflow-y-auto no-scrollbar pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
                {monthsData.map((month) => (
                  <div 
                    key={month.name}
                    onClick={() => setSelectedMonth(month.name)}
                    className={`
                      relative p-5 rounded-2xl border-2 transition-all cursor-pointer group flex flex-col gap-4 overflow-hidden
                      ${selectedMonth === month.name 
                        ? 'bg-white dark:bg-slate-900 border-primary ring-4 ring-primary/5 shadow-2xl' 
                        : 'bg-white/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white'}
                    `}
                  >
                    {/* Background Pattern */}
                    <div className="absolute -right-4 -top-4 size-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all opacity-50"></div>
                    
                    <div className="flex justify-between items-center relative z-10">
                      <h3 className={`text-lg font-black uppercase italic tracking-tighter ${selectedMonth === month.name ? 'text-primary' : 'text-slate-800 dark:text-slate-200'}`}>
                        {month.name}
                      </h3>
                      <span className={`
                        text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm
                        ${month.status === 'critical' ? 'bg-red-500 text-white' : 
                          month.status === 'high' ? 'bg-orange-500 text-white' : 
                          'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}
                      `}>
                        {month.absent} Ausencias
                      </span>
                    </div>

                    <div className="relative z-10 h-16 bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl flex flex-col justify-center px-4 border border-slate-100/50 dark:border-slate-800/50 shadow-inner">
                       <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter italic">Carga de Ausencias</span>
                          <span className="text-[10px] font-black text-slate-600 dark:text-slate-300 italic uppercase tracking-tighter">{month.load}%</span>
                       </div>
                       <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${getStatusColor(month.status)}`}
                            style={{ width: `${month.load}%` }}
                          ></div>
                       </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-tighter text-slate-400 italic">
                      <span>Disp: {100 - month.load}%</span>
                      {selectedMonth === month.name && (
                        <span className="text-primary flex items-center gap-1">
                          Mes Seleccionado
                          <span className="material-symbols-outlined text-xs">check_circle</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selection Detail Sidebar */}
            <div className="w-full xl:w-[480px] shrink-0">
               <div className="bg-slate-900 dark:bg-black rounded-3xl h-full flex flex-col relative overflow-hidden shadow-2xl border border-slate-800">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2"></div>

                  <div className="p-6 relative z-10 shrink-0 border-b border-white/5">
                     <div className="flex items-center justify-between mb-1">
                        <h2 className="text-xl font-black text-white tracking-tighter italic uppercase">Residentes Ausentes</h2>
                        <span className="px-2 py-0.5 bg-primary text-white text-[9px] font-black rounded uppercase tracking-widest">{selectedMonth}</span>
                     </div>
                     <p className="text-slate-400 text-[10px] font-bold italic tracking-tight">Total registrados este mes: {currentAbsenteeList.length} residentes</p>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                     {currentAbsenteeList.length === 0 ? (
                       <div className="flex flex-col items-center justify-center h-full text-center py-20 px-8 text-slate-500">
                          <span className="material-symbols-outlined text-5xl mb-4 opacity-20">event_busy</span>
                          <p className="text-sm font-black uppercase italic tracking-tight mb-1 opacity-40">No hay ausencias registradas</p>
                          <p className="text-[10px] uppercase tracking-widest font-medium opacity-30">Para el filtro: {selectedLevel} · {selectedMonth}</p>
                       </div>
                     ) : (
                       currentAbsenteeList.map(r => (
                         <div key={r.id} className="relative bg-white/5 border border-white/10 rounded-2xl p-4 group hover:bg-white/10 transition-all cursor-pointer">
                            <div className="flex items-start gap-4">
                               <div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-primary transition-colors">
                                  <span className="material-symbols-outlined text-2xl font-black">person</span>
                               </div>
                               <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                     <h4 className="text-sm font-black text-white truncate uppercase italic">{r.name}</h4>
                                     <span className="bg-white/10 px-1.5 py-0.5 rounded text-[8px] font-black text-slate-400 uppercase tracking-tighter">
                                        {r.level} · {r.institution}
                                     </span>
                                  </div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 opacity-70">Servicio de {r.role}</p>
                                  
                                  <div className="flex items-center justify-between">
                                     <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                                        <span className="material-symbols-outlined text-xs text-primary-active">calendar_today</span>
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-tight">{r.range}</span>
                                     </div>
                                     <span className={`
                                        text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest
                                        ${r.type === 'Vacaciones' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-teal-500 text-white shadow-lg shadow-teal-500/20'}
                                     `}>
                                        {r.type}
                                     </span>
                                  </div>
                               </div>
                            </div>
                         </div>
                       ))
                     )}
                  </div>

                  <div className="p-6 relative z-10 shrink-0 mt-auto">
                     <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-white text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-50 active:scale-95 transition-all">
                        <span className="material-symbols-outlined text-lg">description</span>
                        Descargar Reporte PDF
                     </button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Vacations;
