import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

/**
 * Matriz de Capacidad Detallada.
 * Usa HTML <table> con table-fixed para distribución proporcional automática sin scroll horizontal.
 */
const DetailedCapacity = () => {
  const navigate = useNavigate();

  const [selectedYear, setSelectedYear] = React.useState(2024);
  const years = [2024, 2025, 2026, 2027, 2028, 2023, 2022];
  const mainYears = years.slice(0, 5); // Actual + 4 siguientes
  const extraYears = years.slice(5);  // Anteriores

  // Normaliza el nombre sin tildes para usar como slug en la URL
  const toSlug = (name) => name.toLowerCase()
    .replace(/á/g,'a').replace(/é/g,'e').replace(/í/g,'i').replace(/ó/g,'o').replace(/ú/g,'u');

  // Genera lista de residentes simulados basados en el valor actual del slot
  const getMockResidents = (val) => {
    const [current] = val.split('/').map(Number);
    if (!current || current === 0) return [];
    const mocks = [
      "MR1 Henderson Vasquez", "MR3 Juan Carlos", "MR2 Claudia Luna",
      "MR1 Ricardo Pérez", "MR2 Javier Arana", "MR3 María Espinoza",
      "MR1 Luis Torres", "MR2 Ana Belén", "MR3 Roberto Carlos"
    ];
    return mocks.slice(0, current);
  };

  // Datos mock de especialidades y sus ocupaciones mensuales
  const matrixData = [
    { name: 'Epilepsia',        data: ['3/3','3/3','5/3','3/3','1/3','1/3','0/3','2/3','3/3','3/3','2/3','3/3'] },
    { name: 'Neurovasculares',  data: ['2/4','2/4','4/4','4/4','4/4','4/4','6/4','6/4','3/4','3/4','4/4','4/4'] },
    { name: 'Neuroinmunología', data: ['2/2','2/2','1/2','0/2','0/2','1/2','2/2','2/2','2/2','2/2','2/2','2/2'] },
    { name: 'Neurocirugía',     data: ['7/5','8/5','5/5','5/5','5/5','5/5','5/5','5/5','5/5','4/5','4/5','5/5'] },
    { name: 'Neuroimagen',      data: ['1/2','1/2','1/2','1/2','2/2','2/2','2/2','2/2','2/2','2/2','2/2','2/2'] },
    { name: 'Neuropediatría',   data: ['3/3','3/3','3/3','3/3','3/3','3/3','3/3','3/3','3/3','3/3','3/3','3/3'] },
    { name: 'Neurofisiología',  data: ['0/2','0/2','1/2','1/2','2/2','2/2','2/2','2/2','2/2','2/2','2/2','2/2'] },
  ];

  // Detecta el estado de ocupación de una celda y devuelve clases CSS para el chip
  const getCellState = (val) => {
    const [current, max] = val.split('/').map(Number);
    if (current > max)   return 'over';
    if (current === max) return 'full';
    if (current === 0)   return 'empty';
    return 'sub';
  };

  // Clases base de los chips de celda según estado
  const CELL_CLS = {
    over:  'bg-primary text-white border-primary animate-pulse',
    full:  'bg-emerald-500 text-white border-emerald-600',
    empty: 'border-2 border-dashed border-primary/50 bg-slate-50 dark:bg-slate-800/50 text-primary',
    sub:   'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-900/30',
  };

  // Clases de fondo del tooltip en modo claro según estado de ocupación
  const TOOLTIP_CLS = {
    over:  'bg-red-600 text-white dark:bg-red-700',
    full:  'bg-emerald-600 text-white dark:bg-emerald-700',
    empty: 'bg-slate-700 text-white dark:bg-slate-600',
    sub:   'bg-yellow-400 text-yellow-900 dark:bg-yellow-600 dark:text-white',
  };

  // Color del triángulo indicador según estado
  const TRIANGLE_CLS = {
    over:  'border-t-red-600 dark:border-t-red-700',
    full:  'border-t-emerald-600 dark:border-t-emerald-700',
    empty: 'border-t-slate-700 dark:border-t-slate-600',
    sub:   'border-t-yellow-400 dark:border-t-yellow-600',
  };
  const TRIANGLE_BOTTOM_CLS = {
    over:  'border-b-red-600 dark:border-b-red-700',
    full:  'border-b-emerald-600 dark:border-b-emerald-700',
    empty: 'border-b-slate-700 dark:border-b-slate-600',
    sub:   'border-b-yellow-400 dark:border-b-yellow-600',
  };

  const MONTHS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

  return (
    <Layout>
      {/* Contenedor principal - padding reducido para máximo espacio */}
      <div className="flex-1 overflow-hidden p-2 flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

        {/* Título y leyenda superior */}
        <div className="mb-4 flex justify-between items-center flex-wrap gap-3 ml-2">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Matriz de Capacidad por Servicio</h1>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1 opacity-70">Control de Campos Clínicos {selectedYear}</p>
            </div>
            
            {/* Selector de Años - 3 principales + Dropdown */}
            <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl shadow-sm ml-4">
              {mainYears.map(year => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                    selectedYear === year 
                      ? 'bg-primary text-white shadow-md shadow-primary/20' 
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {year}
                </button>
              ))}
              <div className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-2"></div>
              <div className="relative group/year-select">
                <select 
                  className="bg-transparent text-[10px] font-black text-slate-500 outline-none cursor-pointer appearance-none pl-2 pr-6 py-1.5 hover:text-primary transition-colors"
                  value={extraYears.includes(selectedYear) ? selectedYear : "0"}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                >
                  <option value="0" disabled>MÁS...</option>
                  {extraYears.map(year => (
                    <option key={year} value={year} className="dark:bg-slate-900">{year}</option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-1 top-1/2 -translate-y-1/2 text-xs pointer-events-none opacity-50">expand_more</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-3 text-[9px] font-black text-slate-500 uppercase">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-primary"></div> Sobrecapacidad</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></div> Óptimo</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-yellow-200 border border-yellow-300"></div> Sub-ocupado</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm border-2 border-dashed border-primary/50"></div> Crítico</div>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold shadow-sm hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-sm">download</span>
              EXPORTAR EXCEL
            </button>
          </div>
        </div>

        {/* Tabla HTML con table-fixed para distribución proporcional y sin scroll horizontal */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl flex-1 min-h-0 overflow-hidden transition-colors duration-300">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden">
            <table className="table-fixed w-full border-collapse">

              {/* Cabecera sticky con columnas proporcionales - z-index bajo para no tapar burbujas */}
              <thead className="sticky top-0 z-10 bg-slate-100/95 dark:bg-slate-800/95 backdrop-blur-md">
                <tr>
                  <th className="w-[22%] p-2 text-left text-[14px] font-black text-slate-500 uppercase border-b border-r border-slate-200 dark:border-slate-700">
                    Área / Servicio
                  </th>
                  {MONTHS.map(m => (
                    <th key={m} className="text-[14px] font-black text-slate-500 uppercase text-center p-2 border-b border-r border-slate-200/70 dark:border-slate-700/70 last:border-r-0">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Cuerpo de la tabla con navegación por fila */}
              <tbody>
                {matrixData.map((specialty, idx) => (
                  <tr
                    key={idx}
                    onClick={() => navigate(`/especialidad/${toSlug(specialty.name)}`)}
                    className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-primary/5 transition-colors cursor-pointer group/row"
                  >
                    {/* Nombre del servicio */}
                    <td className="p-2.5 border-r border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-primary shrink-0 opacity-60 group-hover/row:opacity-100 transition-opacity"></span>
                        <span className="text-[17px] font-black text-slate-800 dark:text-slate-100 truncate">{specialty.name}</span>
                      </div>
                    </td>

                    {/* Celdas de cada mes */}
                    {specialty.data.map((val, midx) => {
                      const state = getCellState(val);
                      const residents = getMockResidents(val);
                      const showBelow = idx < 5; // Primeras 5 filas muestran burbuja abajo para evitar cabecera (z-index 10)

                      return (
                        <td key={midx} className="p-1 text-center border-r border-slate-50/50 dark:border-slate-800/30 last:border-r-0">
                          {/* Celda con tooltip - hover:z-[110] para elevar la burbuja sobre la cabecera */}
                          <div className="relative group/cell flex items-center justify-center hover:z-[110]">
                            {/* Chip de ocupación - tamaño compacto fijo */}
                            <div className={`inline-flex items-center justify-center w-full h-8 text-[16px] font-black rounded border cursor-pointer transition-all hover:scale-105 hover:z-10 ${CELL_CLS[state]}`}>
                              {val}
                            </div>

                            {/* Burbuja informativa - coloreada según capacidad */}
                            <div className={`
                              absolute ${showBelow ? 'top-full mt-2' : 'bottom-full mb-2'} left-1/2 -translate-x-1/2
                              w-52 p-3 rounded-2xl shadow-2xl z-[100] pointer-events-none
                              opacity-0 group-hover/cell:opacity-100 transition-all duration-200
                              ${showBelow ? 'translate-y-1 group-hover/cell:translate-y-0' : '-translate-y-1 group-hover/cell:translate-y-0'}
                              ${TOOLTIP_CLS[state]}
                              border border-white/20
                            `}>
                              {/* Encabezado con conteo */}
                              <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-white/20">
                                <p className="text-[8px] font-black uppercase tracking-widest opacity-80">Residentes</p>
                                <span className="bg-white/20 px-2 py-0.5 rounded-full text-[9px] font-black">
                                  Total: {residents.length}
                                </span>
                              </div>

                              {/* Lista de residentes */}
                              {residents.length > 0 ? (
                                <ul className="flex flex-col gap-1">
                                  {residents.map((r, i) => (
                                    <li key={i} className="flex items-center gap-1.5 text-[10px] font-bold leading-tight">
                                      <span className="size-1 rounded-full bg-white/60 shrink-0"></span>
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="italic opacity-60 text-[9px]">Sin residentes asignados</p>
                              )}

                              {/* Triángulo indicador - apunta hacia la celda */}
                              <div className={`absolute left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent ${
                                showBelow
                                  ? `bottom-full border-b-[6px] ${TRIANGLE_BOTTOM_CLS[state]}`
                                  : `top-full border-t-[6px] ${TRIANGLE_CLS[state]}`
                              }`}></div>
                            </div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DetailedCapacity;
