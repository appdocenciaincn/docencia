import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * JefaturaCalificaciones.jsx
 * Registro de calificaciones mensuales para residentes rotantes.
 */
const JefaturaCalificaciones = () => {
  const currentMonth = 'Junio 2024';
  const [selectedMonth, setSelectedMonth] = useState('Junio 2024');
  
  // Datos simulados por mes
  const allData = {
    'Junio 2024': [
      { id: 'MA-001', name: 'Dr. Martinez, Alejandro', grade: 'R3', score: 18.5, comment: 'Excelente desempeño en sala de cirugía.' },
      { id: 'SC-002', name: 'Dra. Silva, Camila', grade: 'R2', score: 16.2, comment: 'Buen manejo clínico.' },
      { id: 'JP-003', name: 'Dr. Juarez, Pablo', grade: 'R1', score: '', comment: '' },
    ],
    'Mayo 2024': [
      { id: 'MA-001', name: 'Dr. Martinez, Alejandro', grade: 'R3', score: 17.0, comment: 'Cumple con los objetivos del mes.' },
      { id: 'SC-002', name: 'Dra. Silva, Camila', grade: 'R2', score: 15.5, comment: 'Muestra interés en aprender.' },
      { id: 'JP-003', name: 'Dr. Juarez, Pablo', grade: 'R1', score: 14.0, comment: 'Primer mes de adaptación.' },
    ],
    'Abril 2024': [
      { id: 'MA-001', name: 'Dr. Martinez, Alejandro', grade: 'R3', score: 19.0, comment: 'Sobresaliente en procedimientos.' },
      { id: 'SC-002', name: 'Dra. Silva, Camila', grade: 'R2', score: 16.0, comment: 'Progreso constante.' },
    ]
  };

  const [residents, setResidents] = useState(allData['Junio 2024']);

  // Al cambiar de mes, cargamos los datos correspondientes (si existen)
  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    setResidents(allData[month] || []);
  };

  const isCurrentMonth = selectedMonth === currentMonth;

  const handleScoreChange = (id, value) => {
    if (!isCurrentMonth) return;
    setResidents(residents.map(r => r.id === id ? { ...r, score: value } : r));
  };

  const handleCommentChange = (id, value) => {
    if (!isCurrentMonth) return;
    setResidents(residents.map(r => r.id === id ? { ...r, comment: value } : r));
  };

  const months = ['Junio 2024', 'Mayo 2024', 'Abril 2024'];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header */}
        <div className="p-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-tighter">Evaluación Académica</span>
                <span className="text-slate-400 text-xs font-bold">•</span>
                <span className="text-slate-500 text-xs font-bold">Unidad de Neurología</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
                Calificaciones Mensuales
              </h1>
              <p className="text-slate-500 text-sm mt-2 font-medium">
                {isCurrentMonth 
                  ? `Asignación de ponderación y comentarios de desempeño para el periodo ${selectedMonth}.` 
                  : `Visualización histórica de calificaciones para el periodo ${selectedMonth} (Modo Lectura).`}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-3">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mr-2">Seleccionar Periodo</p>
              <div className="flex items-center gap-1 p-1 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-inner">
                {months.map(m => (
                  <button
                    key={m}
                    onClick={() => handleMonthChange(m)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${
                      selectedMonth === m 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                        : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de Calificaciones */}
        <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            {!isCurrentMonth && (
              <div className="bg-amber-50 dark:bg-amber-900/10 border-b border-amber-100 dark:border-amber-900/30 px-8 py-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-amber-500 text-lg">info</span>
                <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Historial Informativo: Las calificaciones de periodos pasados no pueden ser editadas.</p>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                    <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Residente Rotante</th>
                    <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Nivel</th>
                    <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center w-32">Nota (0-20)</th>
                    <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Comentarios de Desempeño</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {residents.map((r, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 font-black text-xs">
                             {r.name.includes(',') ? r.name.charAt(4) + r.name.split(',')[1].trim().charAt(0) : r.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-900 dark:text-white uppercase italic">{r.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">ID: #RES-2024-{idx+100}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-black rounded-lg uppercase tracking-widest">{r.grade}</span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <input 
                          type="number" 
                          step="0.1"
                          min="0"
                          max="20"
                          placeholder="0.0"
                          value={r.score}
                          disabled={!isCurrentMonth}
                          onChange={(e) => handleScoreChange(r.id, e.target.value)}
                          className={`w-20 text-center py-2.5 border-2 rounded-xl text-md font-black transition-all placeholder:text-slate-300
                            ${!isCurrentMonth 
                              ? 'bg-slate-50 border-slate-100 text-slate-400' 
                              : 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500/20 text-emerald-600 focus:border-emerald-500 focus:ring-0'}
                          `}
                        />
                      </td>
                      <td className="px-8 py-6">
                        <input 
                          type="text" 
                          placeholder={isCurrentMonth ? "Añadir observación cualitativa..." : "-- Sin comentarios adicionales --"}
                          value={r.comment}
                          disabled={!isCurrentMonth}
                          onChange={(e) => handleCommentChange(r.id, e.target.value)}
                          className={`w-full py-2.5 bg-transparent border-none rounded-xl text-xs font-bold placeholder:text-slate-300 transition-all italic
                            ${!isCurrentMonth ? 'text-slate-400 cursor-default' : 'text-slate-500 focus:bg-slate-50 dark:focus:bg-slate-800/50'}
                          `}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-8 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span className="text-[10px] font-black uppercase tracking-widest">
                  {isCurrentMonth ? 'Último autoguardado: Hace 2 minutos' : `Cierre de Acta: ${selectedMonth}`}
                </span>
              </div>
              
              {isCurrentMonth ? (
                <button 
                  className="flex items-center gap-3 px-10 py-4 bg-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                  onClick={() => alert('Calificaciones enviadas exitosamente')}
                >
                  <span className="material-symbols-outlined text-lg">send</span> Enviar calificaciones
                </button>
              ) : (
                <div className="px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">lock</span> Calificaciones Consolidadas
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JefaturaCalificaciones;
