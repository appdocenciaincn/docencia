import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * Módulo de Reportes y Análisis Académico.
 * Proporciona KPIs, filtrado avanzado de residentes y exportación de datos.
 * Adaptado a la estética institucional INCN (Rojo #9b1917).
 */
const Reports = () => {
  const [academicYear, setAcademicYear] = useState('R2');
  const [specialty, setSpecialty] = useState('Neurología Clínica');

  // Datos mock para la tabla de resultados
  const reportData = [
    { id: 1, name: 'Alonso Valdivia', year: 'R2', university: 'UNMSM', rotation: 'Neuro-Cirugía IV', grade: '18.5', progress: 85, initial: 'AV', color: 'bg-primary/20 text-primary' },
    { id: 2, name: 'María Castro', year: 'R2', university: 'UPCH', rotation: 'Neuropatología', grade: '16.0', progress: 60, initial: 'MC', color: 'bg-blue-100 text-blue-600' },
    { id: 3, name: 'Roberto Rojas', year: 'R2', university: 'UNMSM', rotation: 'Neuro-Oncología', grade: '19.2', progress: 95, initial: 'RR', color: 'bg-teal-100 text-teal-600' },
    { id: 4, name: 'Elena Méndez', year: 'R2', university: 'USMP', rotation: 'Cuidados Intensivos', grade: '17.8', progress: 78, initial: 'EM', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        
        {/* Header de Módulo */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-6 shrink-0 shadow-sm z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <nav className="flex gap-1 mb-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">SISTEMA</span>
                <span className="text-[9px] font-bold text-slate-300 mx-2">/</span>
                <span className="text-[9px] font-bold text-primary uppercase tracking-widest">ANALÍTICA</span>
              </nav>
              <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none">Reportes y Análisis Académico</h1>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-slate-50 shadow-sm">
                <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
                Exportar PDF
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all hover:bg-slate-50 shadow-sm">
                <span className="material-symbols-outlined text-[18px]">table_view</span>
                Exportar Excel
              </button>
            </div>
          </div>
        </div>

        {/* Contenido Principal */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <div className="max-w-[1600px] mx-auto">
            
            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border-l-4 border-primary">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Residentes</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">142</span>
                  <span className="text-[10px] font-bold text-green-600 flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[14px]">trending_up</span> +4%
                  </span>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border-l-4 border-blue-500">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Rotaciones Completadas</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">847</span>
                  <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">AÑO ACADÉMICO</span>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border-l-4 border-orange-500">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Reportes Pendientes</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">12</span>
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full text-[9px] font-black uppercase tracking-tighter">URGENTE</span>
                </div>
              </div>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-12 gap-6 items-start">
              
              {/* Panel de Filtros */}
              <section className="col-span-12 lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-2 mb-6 uppercase tracking-widest">
                    <span className="material-symbols-outlined text-primary text-xl">filter_list</span>
                    Configuración de Filtros
                  </h3>
                  
                  <div className="space-y-5">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Buscar Residente</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="Nombre o DNI..." 
                          className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary/20 outline-none placeholder:text-slate-400"
                        />
                        <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-300" style={{ fontSize: '18px' }}>search</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Año Académico</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['R1', 'R2', 'R3', 'R4'].map(r => (
                          <button 
                            key={r}
                            onClick={() => setAcademicYear(r)}
                            className={`py-2 rounded-lg text-[10px] font-black transition-all ${academicYear === r ? 'bg-primary text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-slate-100'}`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Especialidad / Sala</label>
                      <select 
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary/20 outline-none appearance-none font-medium text-slate-700 dark:text-slate-300"
                      >
                        <option>Neurocirugía Adultos</option>
                        <option>Neurología Clínica</option>
                        <option>Neuro-Radiología</option>
                        <option>Cuidados Intensivos</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Universidad de Origen</label>
                      <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary/20 outline-none appearance-none font-medium text-slate-700 dark:text-slate-300">
                        <option>Todas las universidades</option>
                        <option>UNMSM</option>
                        <option>UPCH</option>
                        <option>USMP</option>
                        <option>UIGV</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-3">
                  <button className="flex-1 py-3 bg-primary text-white font-black uppercase tracking-widest rounded-xl text-[10px] transition-transform active:scale-95 shadow-lg shadow-primary/20">
                    Aplicar Inteligencia
                  </button>
                  <button className="px-4 py-3 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl transition-all hover:bg-slate-200">
                    <span className="material-symbols-outlined text-[20px]">refresh</span>
                  </button>
                </div>
              </section>

              {/* Tabla de Resultados */}
              <section className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-800">
                    <h3 className="text-[10px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">Resultados de Análisis</h3>
                    <span className="text-[9px] font-bold text-primary px-2.5 py-1 bg-primary/5 rounded-full border border-primary/10">48 REGISTROS ENCONTRADOS</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50/50 dark:bg-slate-800/30">
                        <tr>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Residente</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Rotación Actual</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Calificación</th>
                          <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Progreso</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {reportData.map((res) => (
                          <tr key={res.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-xl ${res.color} flex items-center justify-center font-black text-[10px] shrink-0 shadow-sm`}>
                                  {res.initial}
                                </div>
                                <div>
                                  <p className="text-sm font-black text-slate-800 dark:text-slate-100 leading-tight group-hover:text-primary transition-colors">{res.name}</p>
                                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{res.year} • {res.university}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{res.rotation}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded text-[10px] font-black border border-slate-200 dark:border-slate-700">
                                {res.grade} / 20
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="w-28 bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mx-auto overflow-hidden">
                                <div 
                                  className="bg-primary h-full rounded-full transition-all duration-1000" 
                                  style={{ width: `${res.progress}%` }}
                                ></div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Reportes Recientes */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Generated Reports (Recently)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-all group bg-slate-50/30">
                      <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-900/10 flex items-center justify-center text-red-500 border border-red-100 dark:border-red-900/20 shadow-sm">
                        <span className="material-symbols-outlined text-2xl">picture_as_pdf</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-black text-slate-800 dark:text-slate-100 leading-tight">Rendimiento_Trimestral.pdf</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">HACE 2 HORAS • 4.2 MB</p>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors cursor-pointer">download</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-all group bg-slate-50/30">
                      <div className="w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/10 flex items-center justify-center text-green-500 border border-green-100 dark:border-green-900/20 shadow-sm">
                        <span className="material-symbols-outlined text-2xl">table_view</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-black text-slate-800 dark:text-slate-100 leading-tight">Asistencia_Anual_2024.xlsx</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">AYER • 1.8 MB</p>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors cursor-pointer">download</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default Reports;
