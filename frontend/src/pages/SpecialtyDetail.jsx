import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import logo from '../assets/logo.svg';

/**
 * Planificación Detallada por Subespecialidad.
 * Usa el Layout compartido para mantener header y sidebar homogéneos.
 */
const SpecialtyDetail = () => {
  const navigate = useNavigate();
  const { name } = useParams();
  const [selectedYear, setSelectedYear] = React.useState(2024);
  const [activeMonth, setActiveMonth] = React.useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isPrintingAnnual, setIsPrintingAnnual] = React.useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Soporte para tecla ESC
  React.useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsSearchModalOpen(false);
    };
    if (isSearchModalOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isSearchModalOpen]);

  // Normalización de texto (quitar tildes)
  const normalize = (str) => {
    return str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() : "";
  };

  // Funciones de Impresión
  const handlePrintMonthly = () => {
    setIsPrintingAnnual(false);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handlePrintAnnual = () => {
    setIsPrintingAnnual(true);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  // Configuración por especialidad (mock)
  const specialtyConfig = {
    epilepsia:        { capacity: 4, total: 28, avg: '82%', r1: 12, r2: 8,  r3: 8  },
    neurovasculares:  { capacity: 6, total: 34, avg: '79%', r1: 14, r2: 10, r3: 10 },
    neuroinmunologia: { capacity: 2, total: 18, avg: '71%', r1: 6,  r2: 6,  r3: 6  },
    neurocirugia:     { capacity: 5, total: 30, avg: '91%', r1: 10, r2: 10, r3: 10 },
    neuroimagen:      { capacity: 2, total: 16, avg: '68%', r1: 6,  r2: 5,  r3: 5  },
    neuropediatria:   { capacity: 3, total: 22, avg: '100%',r1: 8,  r2: 7,  r3: 7  },
    neurofisiologia:  { capacity: 2, total: 14, avg: '59%', r1: 5,  r2: 5,  r3: 4  },
  };

  const key = (name || 'epilepsia').toLowerCase()
    .replace(/á/g,'a').replace(/é/g,'e').replace(/í/g,'i').replace(/ó/g,'o').replace(/ú/g,'u');
  const displayName = name ? name.charAt(0).toUpperCase() + name.slice(1) : 'Epilepsia';
  const config = specialtyConfig[key] || specialtyConfig['epilepsia'];

  const months = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  // Datos mock de la timeline mensual
  const monthlyData = [
    { status: 'optimal', label: `3/${config.capacity} OCUPADO`,         residents: ['Dr. R. Pérez','Dra. C. Luna','Dr. J. Arana'],                                         dist: '1 R1, 1 R2, 1 R3' },
    { status: 'optimal', label: `3/${config.capacity} OCUPADO`,         residents: ['Dr. R. Pérez','Dra. C. Luna','Dr. J. Arana'],                                         dist: '1 R1, 1 R2, 1 R3' },
    { status: 'over',    label: `${config.capacity+1}/${config.capacity} SOBRECUPO`, residents: ['Dr. R. Pérez','Dra. M. Espinoza','Dr. L. Torres','Dra. C. Luna','+1 pendiente'], dist: '2 R1, 2 R2, 1 R3', over: [1,2] },
    { status: 'under',   label: `1/${config.capacity} SUB-OCUPADO`,     residents: ['Dr. J. Arana'],                                                                        dist: '0 R1, 0 R2, 1 R3' },
    { status: 'full',    label: `${config.capacity}/${config.capacity} ÓPTIMO`,     residents: ['Dr. S. Castro','Dra. V. Salas','Dr. P. Ruiz','Dra. A. Vera'],              dist: '2 R1, 1 R2, 1 R3' },
    { status: 'full',    label: `${config.capacity}/${config.capacity} ÓPTIMO`,     residents: [],                                                                           dist: '0 R1, 2 R2, 2 R3' },
    { status: 'empty',   label: `0/${config.capacity} VACÍO`,           residents: [],                                                                                      dist: '' },
    { status: 'optimal', label: `2/${config.capacity} OCUPADO`,         residents: ['Dra. F. Meza','Dr. G. Ortiz'],                                                         dist: '1 R1, 1 R2, 0 R3' },
    { status: 'optimal', label: `3/${config.capacity} OCUPADO`,         residents: [],                                                                                      dist: '1 R1, 1 R2, 1 R3' },
    { status: 'optimal', label: `3/${config.capacity} OCUPADO`,         residents: [],                                                                                      dist: '1 R1, 1 R2, 1 R3' },
    { status: 'full',    label: `${config.capacity}/${config.capacity} ÓPTIMO`,     residents: [],                                                                           dist: '2 R1, 1 R2, 1 R3' },
    { status: 'full',    label: `${config.capacity}/${config.capacity} ÓPTIMO`,     residents: [],                                                                           dist: '1 R1, 2 R2, 1 R3' },
  ];

  const allResidents = [
    { name: 'Dr. Ricardo Pérez', level: 'R1', specialty: 'Neurología' },
    { name: 'Dra. Claudia Luna', level: 'R2', specialty: 'Neurología' },
    { name: 'Dr. Jorge Arana', level: 'R3', specialty: 'Neurología' },
    { name: 'Dra. María Espinoza', level: 'R1', specialty: 'Neuropediatría' },
    { name: 'Dr. Luis Torres', level: 'R2', specialty: 'Neurología' },
    { name: 'Dr. Sergio Castro', level: 'R3', specialty: 'Neurocirugía' },
    { name: 'Dra. Vanessa Salas', level: 'R1', specialty: 'Neurología' },
    { name: 'Dr. Pedro Ruiz', level: 'R2', specialty: 'Neurología' },
    { name: 'Dra. Andrea Vera', level: 'R3', specialty: 'Neurofisiología' },
    { name: 'Dra. Fernanda Meza', level: 'R1', specialty: 'Neurología' },
    { name: 'Dr. Gabriel Ortiz', level: 'R2', specialty: 'Neurología' },
  ];

  const filteredResidents = allResidents.filter(r => 
    normalize(r.name).includes(normalize(searchQuery)) ||
    normalize(r.specialty).includes(normalize(searchQuery))
  );

  // Estilos de cada tarjeta según estado
  const cardStyles = {
    over:    'bg-red-50/80 dark:bg-red-900/10 border-2 border-red-300 dark:border-red-900/40',
    full:    'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800',
    optimal: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800',
    under:   'bg-slate-50 dark:bg-slate-800/20 border border-dashed border-slate-300 dark:border-slate-700',
    empty:   'bg-slate-50 dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800 opacity-60',
  };

  const badgeStyles = {
    over:    'bg-primary text-white',
    full:    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    optimal: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    under:   'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    empty:   'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400',
  };

  return (
    <Layout>
      {/* Área de contenido con timeline + sidebar de estadísticas */}
      <div className="flex flex-1 overflow-hidden print:hidden">
        <main className="flex-1 overflow-hidden flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

          {/* Subheader: breadcrumb + controles de la página */}
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex items-center justify-between flex-wrap gap-4 transition-colors duration-300">
            {/* Breadcrumb + botón Atrás */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary/10 hover:text-primary transition-all text-sm font-bold"
              >
                <span className="material-symbols-outlined text-base">arrow_back</span>
                Atrás
              </button>
              <div className="flex items-center gap-2 ml-4 border-l border-slate-200 dark:border-slate-700 pl-4">
                <span className="material-symbols-outlined text-primary text-2xl">bed</span>
                <span className="text-lg font-black text-slate-800 dark:text-white uppercase tracking-tight">{displayName}</span>
              </div>
            </div>

            {/* Acciones de la página */}
            <div className="flex items-center gap-3">
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl transition-colors">
                {['2024','2025','2026','2027','2028'].map((y) => (
                  <button 
                    key={y} 
                    onClick={() => setSelectedYear(Number(y))}
                    className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${selectedYear === Number(y) ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-primary'}`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dashboard Rápido de Métricas - Reemplaza el título tradicional */}
          <div className="px-6 py-4 bg-white dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 flex items-center gap-6 transition-colors">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Capacidad Actual</span>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1 bg-primary/10 rounded-lg border border-primary/30">
                  <span className="text-xl font-black text-primary leading-none">{config.capacity}</span>
                </div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Cupos disponibles</span>
              </div>
            </div>

            <div className="w-px h-10 bg-slate-100 dark:bg-slate-800"></div>

            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Residentes Totales</span>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
                  <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 leading-none">{config.total}</span>
                </div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">En rotación {selectedYear}</span>
              </div>
            </div>

            <div className="w-px h-10 bg-slate-100 dark:bg-slate-800"></div>

            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Ocupación Promedio</span>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1 bg-indigo-500/10 rounded-lg border border-indigo-500/30">
                  <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 leading-none">{config.avg}</span>
                </div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Uso de plazas</span>
              </div>
            </div>

            <div className="ml-auto flex items-center gap-4">
               <button 
                onClick={handlePrintAnnual}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase tracking-tight hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
               >
                 <span className="material-symbols-outlined text-sm">print</span>
                 Imprimir Resumen
               </button>
               <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase tracking-tight">Servicio Activo</span>
            </div>
          </div>

          {/* Grid de 12 meses (4 columnas x 3 filas para visibilidad total) */}
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            <div className="grid grid-cols-4 gap-4 pb-4">
              {monthlyData.map((month, idx) => (
                <div 
                  key={idx} 
                  onClick={() => {
                    setActiveMonth(idx);
                    setIsSidebarOpen(true);
                  }}
                  className={`
                    p-3.5 rounded-xl shadow-sm flex flex-col gap-2 group transition-all cursor-pointer relative
                    ${cardStyles[month.status]} 
                    ${activeMonth === idx ? 'ring-2 ring-primary border-primary bg-primary/5 shadow-md shadow-primary/10' : 'hover:border-primary'}
                  `}
                >
                  {/* Etiqueta del Mes en la tarjeta */}
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[12px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">{months[idx]}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${badgeStyles[month.status]}`}>{month.label}</span>
                  </div>

                  <div className="space-y-1 min-h-[60px]">
                    {month.residents.length === 0 && <div className="flex items-center justify-center h-full text-slate-200 dark:text-slate-700 text-xs">—</div>}
                    {month.residents.map((r, ri) => (
                      <div key={ri} className={`text-[9px] px-1.5 py-0.5 rounded font-medium truncate ${month.over?.includes(ri) ? 'border border-primary/30 bg-white/80 text-primary font-bold' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                        {r}
                      </div>
                    ))}
                  </div>

                  {month.dist && (
                    <div className="pt-2 border-t border-slate-50 dark:border-slate-800/50">
                      <p className="text-[9px] font-bold uppercase text-slate-400 mb-0.5">Distribución</p>
                      <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 leading-tight">{month.dist}</p>
                    </div>
                  )}

                  {/* Indicador de Selección */}
                  {activeMonth === idx && (
                    <div className="absolute top-1.5 right-1.5">
                      <div className="size-2 bg-primary rounded-full animate-ping"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Sidebar derecho de estadísticas - Colapsable - Oculto en Impresión */}
        <aside className={`
          border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 
          flex flex-col shadow-2xl transition-all duration-300 shrink-0 overflow-hidden
          print:hidden
          ${isSidebarOpen ? 'w-80' : 'w-0 border-l-0'}
        `}>
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-start">
            <div>
              <h3 className="font-black text-base text-slate-900 dark:text-white mb-0.5">
                {activeMonth !== null ? `Configuración: ${months[activeMonth]}` : 'Detalle del Mes'}
              </h3>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Nueva Sección de Capacidad Mensual Específica */}
            <div className="flex justify-between items-center bg-primary/5 p-4 rounded-2xl border border-primary/20 shadow-sm">
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-primary uppercase tracking-widest">Capacidad {activeMonth !== null ? months[activeMonth] : ''}</span>
                 <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Cupos asignados este mes</span>
               </div>
               <span className="text-3xl font-black text-primary">{config.capacity}</span>
            </div>

            {/* Listado de Cupos Estándar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Gestión de Cupos</h4>
                <span className="text-[10px] font-bold text-slate-400">{activeMonth !== null ? (monthlyData[activeMonth].residents.length > config.capacity ? config.capacity : monthlyData[activeMonth].residents.length) : 0}/{config.capacity}</span>
              </div>
              
              <div className="space-y-2">
                {Array.from({ length: config.capacity }).map((_, i) => {
                  const resident = activeMonth !== null ? monthlyData[activeMonth].residents[i] : null;
                  return (
                    <div key={i} className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${resident ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm' : 'bg-slate-50 dark:bg-slate-900/50 border-dashed border-slate-200 dark:border-slate-800'}`}>
                      <div className="flex items-center gap-3">
                        <div className={`size-7 rounded-lg flex items-center justify-center text-[10px] font-black ${resident ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                          {i + 1}
                        </div>
                        <span className={`text-xs font-bold ${resident ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400 italic'}`}>
                          {resident || 'Cupo disponible'}
                        </span>
                      </div>
                      <button 
                        onClick={() => !resident && setIsSearchModalOpen(true)}
                        className={`material-symbols-outlined text-lg transition-colors ${resident ? 'text-slate-300 hover:text-red-500' : 'text-primary hover:scale-110 active:scale-95'}`}
                      >
                        {resident ? 'remove_circle' : 'add_circle'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {activeMonth !== null && monthlyData[activeMonth].residents.length > config.capacity && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2">
                   <span className="material-symbols-outlined text-primary text-sm animate-pulse">warning</span>
                   <h4 className="text-[11px] font-black text-primary uppercase tracking-widest">Sobrecupos</h4>
                </div>
                <div className="space-y-2">
                  {monthlyData[activeMonth].residents.slice(config.capacity).map((r, i) => (
                    <div key={i} className="flex flex-col gap-1 p-2.5 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 shadow-sm relative group/sobrecupo">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="size-7 rounded-lg bg-red-500 text-white flex items-center justify-center text-[10px] font-black shadow-sm font-black">
                           +{i + 1}
                          </div>
                          <span className="text-xs font-bold text-red-700 dark:text-red-300">
                            {r}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           {/* Icono de Exclamación con Tooltip */}
                           <div className="relative group">
                             <span className="material-symbols-outlined text-lg text-primary cursor-help hover:text-red-600 transition-colors">priority_high</span>
                             <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-900 text-white text-[10px] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                               <p className="font-black uppercase tracking-widest mb-1 text-primary">Autorización</p>
                               <p className="font-bold">Autorizado por:</p>
                               <p className="text-slate-300 italic">Dr. Ricardo Pérez (Jefe de Servicio)</p>
                               <div className="absolute top-full right-3 border-4 border-transparent border-t-slate-900"></div>
                             </div>
                           </div>
                           <button className="material-symbols-outlined text-lg text-red-300 hover:text-red-500 transition-colors">
                             remove_circle
                           </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Distribución por Grados (Mensual) */}
            {activeMonth !== null && monthlyData[activeMonth].dist && (
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Distribución {months[activeMonth]}</h4>
                <div className="grid grid-cols-3 gap-2">
                  {monthlyData[activeMonth].dist.split(',').map((d, i) => {
                    const parts = d.trim().split(' ');
                    const val = parts[0];
                    const label = parts[1];
                    const colors = {
                      R1: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/40',
                      R2: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/40',
                      R3: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/40'
                    };
                    return (
                      <div key={i} className={`p-2 rounded-xl border flex flex-col items-center gap-0.5 transition-all hover:scale-105 ${colors[label] || 'bg-slate-50 border-slate-100'}`}>
                        <span className="text-xl font-black leading-none">{val}</span>
                        <span className="text-[8px] font-black uppercase tracking-tighter">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Alertas */}
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
              <div className="flex items-center gap-2 text-primary mb-2">
                <span className="material-symbols-outlined text-lg">error</span>
                <p className="text-[10px] font-bold uppercase">Alertas de Planificación</p>
              </div>
              <ul className="space-y-1.5">
                <li className="text-[11px] text-red-800 dark:text-red-300 font-medium leading-tight">• {activeMonth !== null ? `Sobrecapacidad detectada para ${months[activeMonth]}` : 'Sobrecapacidad crítica en Marzo 2024.'}</li>
                <li className="text-[11px] text-red-800 dark:text-red-300 font-medium leading-tight">• {activeMonth !== null ? `Revisar rotaciones para ${selectedYear}` : 'Vacío en Julio 2024 sin residentes asignados.'}</li>
              </ul>
            </div>
          </div>

          <div className="p-5 border-t border-slate-200 dark:border-slate-800">
            <button 
              onClick={handlePrintMonthly}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm active:scale-95"
            >
              <span className="material-symbols-outlined text-lg">print</span>
              Imprimir Ficha {activeMonth !== null ? months[activeMonth] : ''}
            </button>
          </div>
        </aside>
      </div>

    {/* Plantillas de Impresión */}
      {!isPrintingAnnual && (
        <div className="hidden print:block p-10 font-serif bg-white text-black min-h-screen">
          {/* Ficha Mensual Actual */}
        {/* Encabezado con Logo y Título */}
        <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-8">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Logo" className="size-12 object-contain" />
            <div>
              <h1 className="text-xl font-black uppercase tracking-tighter leading-none">Docencia <span className="text-red-700">/ OEAIDE</span></h1>
              <h2 className="text-[10px] font-bold uppercase text-gray-600 mt-1 tracking-wider">Instituto Nacional de Ciencias Neurológicas</h2>
            </div>
          </div>
          <div className="text-right">
             <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mb-1">Reporte Oficial</p>
             <p className="text-[10px] font-bold">Fecha: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <h3 className="text-center text-2xl font-black underline mb-8 uppercase tracking-widest">Ficha de Planificación Mensual</h3>

        {/* Datos del Servicio */}
        <div className="grid grid-cols-2 gap-y-4 mb-10 text-sm">
          <div><span className="font-bold uppercase">Servicio / Área:</span> {displayName}</div>
          <div><span className="font-bold uppercase">Mes de Rotación:</span> {activeMonth !== null ? months[activeMonth] : '---'}</div>
          <div><span className="font-bold uppercase">Año Académico:</span> {selectedYear}</div>
          <div><span className="font-bold uppercase">Capacidad Máxima:</span> {config.capacity} Plazas</div>
        </div>

        {/* Tabla de Residentes */}
        <div className="mb-10">
          <h4 className="text-lg font-bold border-b border-black mb-4 uppercase">Listado de Médicos Residentes</h4>
          <table className="w-full border-collapse border border-black text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-2 text-left w-12 text-center">N°</th>
                <th className="border border-black p-2 text-left">Nombre y Apellidos</th>
                <th className="border border-black p-2 text-left">Nivel</th>
                <th className="border border-black p-2 text-left">Tipo de Cupo</th>
              </tr>
            </thead>
            <tbody>
              {activeMonth !== null && monthlyData[activeMonth].residents.map((r, i) => (
                <tr key={i}>
                  <td className="border border-black p-2 text-center">{i + 1}</td>
                  <td className="border border-black p-2 font-bold uppercase">{r.replace('+1 pendiente', 'PERSONAL PENDIENTE')}</td>
                  <td className="border border-black p-2 text-center">R{Math.floor(Math.random() * 3) + 1}</td>
                  <td className="border border-black p-2 font-medium">
                    {i < config.capacity ? (
                      'ESTÁNDAR'
                    ) : (
                      <div className="flex flex-col">
                        <span className="font-bold text-red-700">SOBRECUPO</span>
                        <span className="text-[9px] italic text-gray-600">Autorizado por: Dr. Ricardo Pérez</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {activeMonth !== null && Array.from({ length: Math.max(0, config.capacity - monthlyData[activeMonth].residents.length) }).map((_, i) => (
                 <tr key={`empty-${i}`}>
                   <td className="border border-black p-2 text-center text-gray-400">{monthlyData[activeMonth].residents.length + i + 1}</td>
                   <td className="border border-black p-2 text-gray-400 italic">VACANTE DISPONIBLE</td>
                   <td className="border border-black p-2 text-center text-gray-400">---</td>
                   <td className="border border-black p-2 text-gray-400 text-sm">ESTÁNDAR</td>
                 </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Resumen de Distribución */}
        <div className="mb-16">
          <h4 className="text-lg font-bold border-b border-black mb-4 uppercase">Resumen de Distribución de Grados</h4>
          <div className="flex gap-10">
             {activeMonth !== null && monthlyData[activeMonth].dist.split(',').map((d, i) => (
               <div key={i} className="flex gap-2">
                 <span className="font-bold">{d.trim().split(' ')[1]}:</span>
                 <span>{d.trim().split(' ')[0]} médicos</span>
               </div>
             ))}
          </div>
        </div>

        {/* Firma */}
        <div className="mt-auto flex justify-end">
          <div className="flex flex-col items-center">
            <div className="w-64 border-t-2 border-black mb-2"></div>
            <p className="text-xs font-bold uppercase">DRA. LUZ HELENA VILLALOBOS</p>
            <p className="text-[10px] uppercase text-gray-600">Jefa de la Oficina de Apoyo a la Docencia e Investigación</p>
            <p className="text-[10px] text-gray-500">INCN - Lima, Perú</p>
          </div>
        </div>

        {/* Pie de Página */}
        <div className="absolute bottom-10 left-10 right-10 flex justify-between text-[8px] text-gray-400 border-t border-gray-200 pt-2">
          <p>Sistema de Gestión de Docencia - INCN © {new Date().getFullYear()}</p>
          <p>Página 1 de 1</p>
        </div>
      </div>
      )}

      {isPrintingAnnual && (
        <div className="hidden print:block p-10 font-serif bg-white text-black min-h-screen">
          {/* Resumen Anual */}
          <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-8">
            <div className="flex items-center gap-4">
              <img src={logo} alt="Logo" className="size-12 object-contain" />
              <div>
                <h1 className="text-xl font-black uppercase tracking-tighter leading-none">Docencia <span className="text-red-700">/ OEAIDE</span></h1>
                <h2 className="text-[10px] font-bold uppercase text-gray-600 mt-1 tracking-wider">Instituto Nacional de Ciencias Neurológicas</h2>
              </div>
            </div>
            <div className="text-right">
               <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mb-1 text-red-700">Resumen Ejecutivo Anual</p>
               <p className="text-[10px] font-bold">Año Académico: {selectedYear}</p>
            </div>
          </div>

          <h3 className="text-center text-2xl font-black underline mb-8 uppercase tracking-widest text-gray-800">Consolidado Anual de Rotaciones</h3>

          <div className="mb-6 flex justify-between text-sm uppercase">
            <div><span className="font-bold">Servicio / Área:</span> {displayName}</div>
            <div><span className="font-bold">Total Capacidad:</span> {config.capacity} x 12 Meses</div>
          </div>

          {/* Tabla de Resumen Anual */}
          <table className="w-full border-collapse border border-black text-[10px] mb-10">
            <thead>
              <tr className="bg-gray-100 uppercase">
                <th className="border border-black p-2">Mes</th>
                <th className="border border-black p-2">Médicos Rotantes</th>
                <th className="border border-black p-2">Distribución</th>
                <th className="border border-black p-2 w-20 text-center">Estado</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((m, i) => (
                <tr key={i}>
                  <td className="border border-black p-2 font-bold uppercase">{months[i]}</td>
                  <td className="border border-black p-2 italic leading-tight">
                    {m.residents.length > 0 ? (
                      <div className="flex flex-col gap-0.5">
                        {m.residents.map((r, ri) => (
                          <span key={ri} className="block">• {r}</span>
                        ))}
                      </div>
                    ) : (
                      'SIN ROTANTES'
                    )}
                  </td>
                  <td className="border border-black p-2 text-center font-bold tracking-tighter">
                    {m.dist || '---'}
                  </td>
                  <td className="border border-black p-2 text-center uppercase font-black">
                    {m.status === 'over' ? 'Sobre' : m.status === 'optimal' ? 'Optimo' : 'Bajo'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Firma de Validación */}
          <div className="mt-20 flex justify-end">
            <div className="flex flex-col items-center">
              <div className="w-64 border-t-2 border-black mb-2"></div>
              <p className="text-xs font-bold uppercase">DRA. LUZ HELENA VILLALOBOS</p>
              <p className="text-[10px] uppercase text-gray-600 font-medium">Jefa de la Oficina de Apoyo a la Docencia e Investigación</p>
              <p className="text-[10px] text-gray-500">INCN - Lima, Perú</p>
            </div>
          </div>

          {/* Pie de Página */}
          <div className="absolute bottom-10 left-10 right-10 flex justify-between text-[8px] text-gray-400 border-t border-gray-200 pt-2">
            <p>Reporte Consolidado Anual generado automáticamente por el Sistema Docencia/OEAIDE</p>
            <p>{new Date().toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Modal de Búsqueda de Residentes */}
      {isSearchModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
            onClick={() => setIsSearchModalOpen(false)}
          ></div>
          
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.3)] overflow-hidden animate-in fade-in zoom-in duration-300">
            {/* Header del Modal */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">person_search</span>
                </div>
                <div>
                  <h3 className="font-black text-lg text-slate-900 dark:text-white leading-none">Asignar Residente</h3>
                  <p className="text-xs text-slate-500 mt-1">Busca un médico en la base de datos actual</p>
                </div>
              </div>
              <button 
                onClick={() => setIsSearchModalOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Buscador */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="relative flex items-center">
                <span className="absolute left-3 material-symbols-outlined text-slate-400">search</span>
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Escribe un nombre o especialidad..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                />
              </div>
            </div>

            {/* Resultados */}
            <div className="max-h-[350px] overflow-y-auto p-4 custom-scrollbar">
              <div className="space-y-2">
                {filteredResidents.length > 0 ? filteredResidents.map((resident, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-100 dark:hover:border-slate-800 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-black text-xs text-slate-500 dark:text-slate-400">
                        {resident.level}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900 dark:text-white leading-none">{resident.name}</span>
                        <span className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-wider">{resident.specialty}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        // Aquí iría la lógica de persistencia
                        setIsSearchModalOpen(false);
                        setSearchQuery('');
                      }}
                      className="p-2 bg-primary/10 text-primary rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white flex items-center gap-1 text-[10px] font-black uppercase"
                    >
                      <span>Asignar</span>
                      <span className="material-symbols-outlined text-xs">arrow_forward</span>
                    </button>
                  </div>
                )) : (
                  <div className="py-10 text-center">
                    <p className="text-slate-400 text-sm font-medium">No se encontraron residentes</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end">
               <button 
                onClick={() => setIsSearchModalOpen(false)}
                className="px-6 py-2 rounded-xl text-sm font-black text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors uppercase tracking-tight"
               >
                 Cancelar
               </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default SpecialtyDetail;
