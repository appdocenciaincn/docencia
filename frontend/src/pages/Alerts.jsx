import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * Módulo de Gestión de Alertas y Notificaciones.
 * Permite supervisar vacantes críticas y configurar canales de aviso.
 * Implementa un diseño de doble panel (Monitoreo y Configuración).
 */
const Alerts = () => {
  const [activeTab, setActiveTab] = useState('Alta');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  // Datos mock para las alertas
  const alertsData = [
    {
      id: 1,
      title: 'Vacante Crítica: Neurología Pediátrica',
      priority: 'Alta',
      time: 'Hace 15 min',
      description: 'Sede: Hospital Nacional Dos de Mayo. 0 residentes asignados para el periodo May-Jun 2024. Riesgo de pérdida de plaza.',
      icon: 'emergency',
      color: 'text-red-600 bg-red-100 border-red-200'
    },
    {
      id: 2,
      title: 'Vacante Crítica: Unidad de Ictus',
      priority: 'Alta',
      time: 'Hace 2 horas',
      description: 'Sede: INCN Principal. Rotación finaliza en 3 días sin relevo confirmado (0 residentes entrantes).',
      icon: 'error',
      color: 'text-red-600 bg-red-100 border-red-200'
    },
    {
      id: 3,
      title: 'Sobrecapacidad: Neurocirugía',
      priority: 'Media',
      time: 'Ayer',
      description: 'Exceso de 2 residentes en el servicio. Requiere redistribución inmediata para evitar saturación.',
      icon: 'group_add',
      color: 'text-orange-600 bg-orange-100 border-orange-200'
    },
    {
      id: 4,
      title: 'Pendiente: Firma de Convenio',
      priority: 'Baja',
      time: 'Hace 2 días',
      description: 'Sede: Clínica San Felipe. El convenio de rotación externa vence el próximo mes.',
      icon: 'description',
      color: 'text-blue-600 bg-blue-100 border-blue-200'
    }
  ];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50/30 dark:bg-slate-950/20 overflow-hidden">
        
        {/* Encabezado */}
        <div className="p-8 pb-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
          <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-white uppercase">
            Gestión de Alertas
          </h1>
          <p className="text-sm text-slate-500 font-medium italic mt-1">
            Supervisión en tiempo real de vacantes críticas y automatización de notificaciones.
          </p>
        </div>

        {/* Contenido Scrollable */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-8">
          {/* Layout de Doble Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-[1600px] mx-auto w-full">
            
            {/* Panel Izquierdo: Alertas Activas */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/20">
                  <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">warning</span>
                    Alertas Activas
                  </h3>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-600 text-[9px] font-black uppercase border border-red-200">
                      4 Críticas
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-600 text-[9px] font-black uppercase border border-orange-200">
                      12 Media
                    </span>
                  </div>
                </div>

                {/* Filtros de Prioridad */}
                <div className="flex border-b border-slate-100 dark:border-slate-800 px-6 gap-8 bg-white dark:bg-slate-900">
                  {['Alta', 'Media', 'Baja'].map(tab => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`
                        py-4 text-[10px] font-black uppercase tracking-widest transition-all relative
                        ${activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}
                      `}
                    >
                      Prioridad {tab}
                      {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"></div>}
                    </button>
                  ))}
                </div>

                {/* Lista de Alertas */}
                <div className="divide-y divide-slate-50 dark:divide-slate-800">
                  {alertsData.filter(a => a.priority === activeTab).map(alert => (
                    <div key={alert.id} className="p-6 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all group">
                      <div className="flex gap-5">
                        <div className={`mt-1 flex-shrink-0 size-12 rounded-2xl flex items-center justify-center border ${alert.color.split(' ')[0]} ${alert.color.split(' ')[1]} ${alert.color.split(' ')[2]}`}>
                          <span className="material-symbols-outlined text-2xl">{alert.icon}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-black text-slate-800 dark:text-white uppercase text-sm tracking-tight">{alert.title}</h4>
                            <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">{alert.time}</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed max-w-2xl">
                            {alert.description}
                          </p>
                          <div className="flex gap-3">
                            <button className="px-4 py-2 bg-primary text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:brightness-110 shadow-lg shadow-primary/20 transition-all">
                              Gestionar Urgente
                            </button>
                            <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                              Ver Detalles
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-5 bg-slate-50/50 dark:bg-slate-800/20 text-center border-t border-slate-100 dark:border-slate-800">
                  <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">
                    Ver todas las alertas históricas
                  </button>
                </div>
              </div>
            </div>

            {/* Panel Derecho: Configuración y Métricas */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Configuración de Notificaciones */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-8">
                <div className="mb-8">
                  <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">notifications_active</span>
                    Configuración
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">Canales de notificación automatizados</p>
                </div>

                <div className="space-y-6">
                  {/* Email Toggle */}
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-slate-400">mail</span>
                      <div>
                        <p className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-tighter">Alertas por Email</p>
                        <p className="text-[9px] text-slate-500 font-medium">Coordinadores de Sede</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setEmailAlerts(!emailAlerts)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${emailAlerts ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <div className={`absolute top-0.5 size-4 bg-white rounded-full transition-all ${emailAlerts ? 'left-[22px]' : 'left-0.5'}`}></div>
                    </button>
                  </div>

                  {/* SMS Toggle */}
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-slate-400">sms</span>
                      <div>
                        <p className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-tighter">Alertas por SMS</p>
                        <p className="text-[9px] text-slate-500 font-medium">Solo prioridades críticas</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSmsAlerts(!smsAlerts)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${smsAlerts ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <div className={`absolute top-0.5 size-4 bg-white rounded-full transition-all ${smsAlerts ? 'left-[22px]' : 'left-0.5'}`}></div>
                    </button>
                  </div>

                  <div className="py-4 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-5">Disparadores Automáticos</h4>
                    <div className="space-y-4">
                      {[
                        { l: 'Inicio de Rotación', v: true },
                        { l: 'Límites de Capacidad', v: true },
                        { l: 'Plazos de Aprobación', v: false },
                        { l: 'Solicitudes de Cambio', v: true }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <p className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tighter">{item.l}</p>
                          <div className={`size-2 rounded-full ${item.v ? 'bg-primary shadow-[0_0_8px_rgba(155,25,23,0.5)]' : 'bg-slate-300'}`}></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-4 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-primary/10 transition-all flex items-center justify-center gap-3 border border-primary/10">
                    <span className="material-symbols-outlined text-lg">settings_suggest</span>
                    Personalizar Triggers
                  </button>
                </div>
              </div>

              {/* Cuadro de Métricas */}
              <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 relative overflow-hidden group">
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                  <span className="material-symbols-outlined text-[120px] text-primary">monitoring</span>
                </div>
                <h4 className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mb-6">Rendimiento Mensual</h4>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-3xl font-black text-slate-800 dark:text-white leading-none mb-1">124</p>
                    <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter">Alertas Emitidas</p>
                  </div>
                  <div>
                    <p className="text-3xl font-black text-emerald-600 leading-none mb-1">92%</p>
                    <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter">Resueltas &lt; 24h</p>
                  </div>
                </div>
                <div className="mt-8 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full bg-primary w-[92%] shadow-[0_0_10px_rgba(155,25,23,0.4)]"></div>
                </div>
              </div>

            </div>
          </div>
        </main>

        {/* Footer Institucional */}
        <footer className="px-8 py-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-slate-400 text-[10px] uppercase font-black tracking-[0.4em] opacity-40 select-none">
            © 2024 INSTITUTO NACIONAL DE CIENCIAS NEUROLÓGICAS — UNIDAD DE DOCENCIA
          </p>
        </footer>
      </div>
    </Layout>

  );
};

export default Alerts;
