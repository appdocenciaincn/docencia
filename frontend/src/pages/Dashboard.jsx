import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

/**
 * Dashboard principal del INCN Docencia.
 * Usa el Layout compartido (Header + Sidebar homogéneos).
 */
const Dashboard = () => {
  const navigate = useNavigate();

  // Datos mock para la matriz de capacidad
  const specialtyData = [
    { name: 'Epilepsia',       monthly: ['2/4', '4/4', '5/4', '2/4', '0/4', '3/4', '3/4', '4/4', '1/4', '2/4', '2/4', '2/4'] },
    { name: 'Neurovasculares', monthly: ['6/6', '6/6', '4/6', '4/6', '5/6', '6/6', '6/6', '6/6', '2/6', '1/6', '4/6', '4/6'] },
    { name: 'Neuroinmunología',monthly: ['1/3', '0/3', '0/3', '2/3', '3/3', '3/3', '2/3', '2/3', '2/3', '2/3', '3/3', '3/3'] },
    { name: 'Neurocirugía',    monthly: ['5/5', '6/5', '7/5', '5/5', '5/5', '5/5', '5/5', '5/5', '5/5', '5/5', '5/5', '5/5'] },
  ];

  // Color de celda según ocupación
  const getCellClass = (val) => {
    const [current, max] = val.split('/').map(Number);
    if (current > max) return 'bg-primary text-white animate-pulse';
    if (current === max) return 'bg-emerald-500 text-white';
    if (current === 0) return 'bg-amber-400/20 text-amber-700 dark:text-amber-400 border border-amber-400/30';
    return 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30';
  };

  return (
    <Layout>
      <main className="flex-1 overflow-y-auto p-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

        {/* Título y acciones */}
        <div className="flex flex-wrap justify-between gap-6 mb-8 items-end">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Bienvenidos</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Gestión de campos clínicos y rotaciones por subespecialidad · INCN 2024</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 text-sm font-bold shadow-sm hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-base">filter_list</span>
              Filtrar
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
              <span className="material-symbols-outlined text-base">download</span>
              Exportar Reporte
            </button>
          </div>
        </div>

        {/* Tarjetas KPI - Dashboard Informativo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Ocupación Total',        val: '85%', diff: '+2.4%',    color: 'emerald', icon: 'group' },
            { label: 'Alertas Críticas',       val: '12',  diff: 'Alerta',    color: 'red',     icon: 'priority_high' },
            { label: 'Vacantes Libres',        val: '14',  diff: 'Próx Mes',  color: 'emerald', icon: 'event_available' },
            { label: 'ROTACIÓN INTERNA',       val: '24',  diff: 'Activo',    color: 'blue',    icon: 'home_work' },
            { label: 'ROTACIÓN EXTERNA',       val: '12',  diff: 'Activo',    color: 'emerald', icon: 'flight_land' },
            { label: 'ROTACIÓN INTERNACIONAL', val: '05',  diff: 'Activo',    color: 'indigo',  icon: 'public' },
            { label: 'RESIDENTES DE VACACIONES',val: '08',  diff: 'Junio',     color: 'amber',   icon: 'event_busy' },
            { label: 'RESIDENTES DE LICENCIA',  val: '03',  diff: 'Médica',    color: 'red',     icon: 'medical_services' },
          ].map((kpi, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300 hover:shadow-md">
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2 rounded-lg ${
                  kpi.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' :
                  kpi.color === 'red' ? 'bg-red-50 dark:bg-red-900/20 text-red-600' :
                  kpi.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' :
                  kpi.color === 'indigo' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' :
                  'bg-amber-50 dark:bg-amber-900/20 text-amber-600'
                }`}>
                  <span className="material-symbols-outlined text-xl">{kpi.icon}</span>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                  kpi.color === 'red' ? 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300' :
                  kpi.color === 'emerald' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' :
                  kpi.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300' :
                  kpi.color === 'indigo' ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300' :
                  'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                }`}>
                  {kpi.diff}
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider leading-tight">{kpi.label}</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white mt-1.5">{kpi.val}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Heatmap de Ocupación */}
          <div className="flex-1 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto transition-colors duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Ocupación por Subespecialidad</h2>
              <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-primary"></div> Sobrecarga</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-emerald-500"></div> Óptimo</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-amber-400"></div> Bajo</div>
              </div>
            </div>

            <div className="min-w-[700px]">
              {/* Cabecera de meses */}
              <div className="grid grid-cols-[160px_repeat(12,1fr)] mb-3 border-b border-slate-100 dark:border-slate-800 pb-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Servicio</div>
                {['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'].map(m => (
                  <div key={m} className="text-[10px] font-bold text-slate-400 text-center uppercase">{m}</div>
                ))}
              </div>

              {/* Filas de especialidades */}
              {specialtyData.map((row, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(`/especialidad/${row.name.toLowerCase().replace(/á/g,'a').replace(/é/g,'e').replace(/í/g,'i').replace(/ó/g,'o').replace(/ú/g,'u')}`)}
                  className="grid grid-cols-[160px_repeat(12,1fr)] py-2 border-b border-slate-50 dark:border-slate-800/50 items-center hover:bg-primary/5 cursor-pointer transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">{row.name}</div>
                  {row.monthly.map((cell, cidx) => (
                    <div key={cidx} className="p-1">
                      <div className={`text-[10px] font-bold py-1.5 rounded text-center ${getCellClass(cell)}`}>{cell}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Panel lateral de Alertas */}
          <div className="w-full lg:w-72 flex flex-col gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
              <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">warning</span>
                Alertas Activas
              </h2>
              <div className="space-y-3">
                {[
                  { title: 'Neuroinmunología', msg: 'Vacante disponible en Mayo. Sin rotantes.', type: 'warning' },
                  { title: 'Neuropediatría',   msg: 'Baja ocupación en Junio (1/5 plazas).',    type: 'info' },
                  { title: 'Neurocirugía',     msg: 'Sobrepasa el límite en Abril.',             type: 'danger' },
                ].map((alert, idx) => (
                  <div key={idx} className={`p-3 rounded-r-lg border-l-4 ${alert.type === 'warning' ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-400' : alert.type === 'danger' ? 'bg-red-50 dark:bg-red-900/10 border-primary' : 'bg-slate-50 dark:bg-slate-800 border-slate-400'}`}>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">{alert.title}</p>
                    <p className="text-[10px] text-slate-500 mt-1">{alert.msg}</p>
                    <button className="text-[10px] font-bold text-primary mt-1.5 uppercase tracking-wide">Gestionar</button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors uppercase">
                Ver todas
              </button>
            </div>

            {/* Capacidad Global */}
            <div className="bg-gradient-to-br from-primary to-red-900 p-6 rounded-xl text-white shadow-xl shadow-primary/20">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-2xl opacity-80">info</span>
                <h3 className="font-bold">Capacidad Global</h3>
              </div>
              <p className="text-sm text-white/80 mb-4 leading-relaxed">El INCN tiene disponibilidad del 15% para rotaciones externas en 2024.</p>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div className="bg-white rounded-full h-full" style={{ width: '85%' }}></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase">
                <span>Ocupado: 85%</span>
                <span>Libre: 15%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de Actividades Recientes */}
        <div className="mt-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors duration-300">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Actividades Recientes</h2>
            <button className="text-xs font-bold text-primary uppercase">Historial Completo</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Residente</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Origen</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Destino</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">RP</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Dr. Ricardo Pérez</p>
                      <p className="text-[10px] text-slate-500 uppercase">R3 Neurología</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-slate-600 dark:text-slate-400">Neurovasculares</td>
                <td className="px-6 py-4 text-xs text-slate-600 dark:text-slate-400">Epilepsia</td>
                <td className="px-6 py-4 text-center">
                  <span className="px-2 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 text-[10px] font-bold uppercase">Pendiente</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </Layout>
  );
};

export default Dashboard;
