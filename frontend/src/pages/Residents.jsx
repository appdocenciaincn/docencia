import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ResidenciaDashboard from '../components/ResidentDnD/ResidenciaDashboard';

/**
 * Directorio de Residentes.
 * Permite la búsqueda, filtrado y gestión de los médicos residentes del INCN.
 * Implementa vista galería, buscador, filtros avanzados, paginación y ficha técnica expandida.
 */
const Residents = () => {
  const navigate = useNavigate();

  // Estados de UI
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem('residentsViewMode') || 'list';
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedResident, setSelectedResident] = useState(null); // Estado para la ficha técnica expandida
  const modalRef = useRef(null);

  // Función para alternar pantalla completa
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      if (modalRef.current) {
        modalRef.current.requestFullscreen().catch((err) => {
          console.error(`Error al intentar activar pantalla completa: ${err.message}`);
        });
      }
    } else {
      document.exitFullscreen();
    }
  };

  // Guardar preferencia de vista localmente
  useEffect(() => {
    localStorage.setItem('residentsViewMode', viewMode);
  }, [viewMode]);
  const itemsPerPage = 10;

  // Estados de Filtros
  const [academicRange, setAcademicRange] = useState('TODOS');
  const [selectedStatuses, setSelectedStatuses] = useState(['Activo / Servicio', 'En Vacaciones', 'Rotando Externo', 'Baja Temporal']);
  const [selectedSpecialty, setSelectedSpecialty] = useState('Cualquier Área');
  const [selectedUnis, setSelectedUnis] = useState(['UNMSM', 'UPCH', 'USMP', 'UNFV']);

  // Función para normalizar texto
  const normalize = (str) => {
    return str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() : "";
  };

  // Lógica de Filtrado
  const filteredResidents = useMemo(() => {
    return residentsData.filter(r => {
      const searchMatch = !searchTerm || 
        normalize(r.name).includes(normalize(searchTerm)) ||
        normalize(r.specialty).includes(normalize(searchTerm)) ||
        normalize(r.grade).includes(normalize(searchTerm)) ||
        normalize(r.uni).includes(normalize(searchTerm)) ||
        normalize(r.dni).includes(normalize(searchTerm)) ||
        normalize(r.code).includes(normalize(searchTerm));

      const academicMatch = academicRange === 'TODOS' || r.grade === academicRange;
      const statusMatch = selectedStatuses.includes(r.statusLabel);
      const specialtyMatch = selectedSpecialty === 'Cualquier Área' || r.specialty === selectedSpecialty;
      const uniMatch = selectedUnis.includes(r.uni);

      return searchMatch && academicMatch && statusMatch && specialtyMatch && uniMatch;
    });
  }, [searchTerm, academicRange, selectedStatuses, selectedSpecialty, selectedUnis]);

  // Lógica de Paginación
  const totalPages = Math.ceil(filteredResidents.length / itemsPerPage);
  const paginatedResidents = filteredResidents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleApplyFilters = () => {
    setCurrentPage(1);
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    setAcademicRange('TODOS');
    setSelectedStatuses(['Activo / Servicio', 'En Vacaciones', 'Rotando Externo', 'Baja Temporal']);
    setSelectedSpecialty('Cualquier Área');
    setSelectedUnis(['UNMSM', 'UPCH', 'USMP', 'UNFV']);
    setSearchTerm('');
    setCurrentPage(1);
  };

  const toggleStatus = (status) => {
    setSelectedStatuses(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const toggleUni = (uni) => {
    setSelectedUnis(prev => 
      prev.includes(uni) ? prev.filter(u => u !== uni) : [...prev, uni]
    );
  };

  return (
    <Layout>
      <div className="flex flex-1 overflow-hidden relative">
        <main className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-300">
          
          {/* Header */}
          <div className="p-6 pb-0 flex flex-col gap-6 bg-white dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 transition-colors">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">groups</span>
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic leading-none">
                    Directorio
                  </h1>
                  <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Gestión Académica de Médicos Residentes</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 flex-wrap w-full xl:w-auto">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-black uppercase tracking-tight shadow-sm ${
                    showFilters 
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{showFilters ? 'filter_alt_off' : 'filter_alt'}</span>
                  {showFilters ? 'Ocultar Filtros' : 'Filtros'}
                </button>
                <button 
                  onClick={() => navigate('/residentes/directorio')}
                  className="flex flex-none items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-tight rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
                >
                  <span className="material-symbols-outlined text-lg text-primary">contact_page</span>
                  Directorio General
                </button>
                <button className="flex flex-none items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-tight rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm">
                  <span className="material-symbols-outlined text-lg">layers</span>
                  Acciones en Masa
                </button>
                <button 
                  onClick={() => navigate('/residentes/nuevo')}
                  className="flex flex-none items-center justify-center gap-2 px-6 py-2.5 bg-primary text-white text-xs font-black uppercase tracking-tight rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">person_add</span>
                  Nuevo Residente
                </button>
              </div>
            </div>

            {/* Buscador y Toolbar */}
            <div className="flex flex-col lg:flex-row items-center justify-between pb-6 gap-4">
              <div className="relative w-full lg:max-w-sm">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">search</span>
                <input 
                  type="text" 
                  placeholder="Buscar por nombre, DNI, especialidad o código de residente..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                />
              </div>

              <div className="flex items-center gap-6 bg-slate-50 dark:bg-slate-800/40 px-6 py-2 rounded-2xl border border-slate-100 dark:border-slate-800/50 w-full lg:w-auto overflow-x-auto no-scrollbar">
                <div className="flex flex-col min-w-max text-center px-2">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">Total Residentes</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white mt-1">128</span>
                </div>
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex flex-col min-w-max text-center px-2">
                  <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest leading-none">Residentes Actuales</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white mt-1">50</span>
                </div>
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex flex-col min-w-max text-center px-2">
                  <span className="text-[8px] font-black text-rose-800 dark:text-rose-400 uppercase tracking-widest leading-none">Exresidentes</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white mt-1">78</span>
                </div>
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 ml-2"></div>
                
                {/* Selector de Ordenar */}
                <div className="flex items-center gap-2 min-w-max px-2">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Ordenar por:</span>
                  <select className="bg-transparent border-none text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-tight focus:ring-0 cursor-pointer">
                    <option>Nombre A-Z</option>
                    <option>Nota Promedio</option>
                    <option>Fecha Ingreso</option>
                  </select>
                </div>

                <div className="flex items-center gap-1 border-l border-slate-200 dark:border-slate-700 pl-4">
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-800 text-rose-800 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                  >
                    <span className="material-symbols-outlined text-xl">view_list</span>
                  </button>
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-rose-800 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                  >
                    <span className="material-symbols-outlined text-xl">grid_view</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Listado Principal */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            {viewMode === 'list' ? (
              <div className="grid gap-4">
                {paginatedResidents.map((resident, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/40 transition-all shadow-sm group">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
                      <div className="flex items-center gap-4 min-w-[320px]">
                        <div className="relative cursor-pointer" onClick={() => setSelectedResident(resident)}>
                          <div className="size-14 rounded-full overflow-hidden border-2 border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 shadow-inner">
                            <img src={resident.img} alt={resident.name} className="w-full h-full object-cover" />
                          </div>
                          <span className={`absolute bottom-0 right-0 size-4 border-2 border-white dark:border-slate-900 rounded-full ${resident.statusColor.replace('text-', 'bg-')}`}></span>
                        </div>
                        <div>
                          <h3 
                            className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight cursor-pointer"
                            onClick={() => setSelectedResident(resident)}
                          >
                            {resident.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-black uppercase tracking-widest">
                              {resident.specialty}
                            </span>
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">
                              {resident.grade} — {resident.uni}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-1 grid grid-cols-2 md:grid-cols-3 gap-6 w-full text-[11px]">
                        <div>
                          <p className="font-black text-slate-400 uppercase tracking-widest text-[9px]">Rotación Actual</p>
                          <p className="font-bold text-slate-700 dark:text-slate-300 mt-0.5 truncate">{resident.currentArea}</p>
                        </div>
                        <div>
                          <p className="font-black text-slate-400 uppercase tracking-widest text-[9px]">Periodo</p>
                          <p className="font-bold text-slate-700 dark:text-slate-300 mt-0.5">{resident.period}</p>
                        </div>
                        <div className="hidden md:block">
                          <p className="font-black text-slate-400 uppercase tracking-widest text-[9px]">Desempeño</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`font-black ${resident.score >= 17 ? 'text-emerald-500' : 'text-primary'}`}>{resident.score}</span>
                            <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div className={`h-full ${resident.score >= 17 ? 'bg-emerald-500' : 'bg-primary'}`} style={{ width: `${(resident.score/20) * 100}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800 text-[10px]">
                        <button 
                          onClick={() => setSelectedResident(resident)}
                          className="flex-1 lg:flex-none px-4 py-2 bg-primary/5 text-primary hover:bg-primary hover:text-white rounded-lg font-black uppercase tracking-widest transition-all"
                        >
                          Ver Perfil
                        </button>
                        <button className="p-2 text-slate-400 hover:text-primary rounded-lg transition-all">
                          <span className="material-symbols-outlined text-lg">mail</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                {paginatedResidents.map((resident, idx) => (
                  <div key={idx} className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4 cursor-pointer" onClick={() => setSelectedResident(resident)}>
                        <div className="size-24 rounded-[2rem] overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-xl group-hover:scale-105 transition-transform duration-500">
                          <img src={resident.img} alt={resident.name} className="w-full h-full object-cover" />
                        </div>
                        <span className={`absolute -bottom-1 -right-1 size-6 border-4 border-white dark:border-slate-900 rounded-full shadow-lg ${resident.statusColor.replace('text-', 'bg-')}`}></span>
                      </div>
                      
                      <h3 
                        className="font-black text-slate-900 dark:text-white text-base leading-tight px-2 h-10 flex items-center justify-center italic cursor-pointer group-hover:text-primary transition-all"
                        onClick={() => setSelectedResident(resident)}
                      >
                        {resident.name}
                      </h3>
                      
                      <div className="flex flex-wrap justify-center gap-1.5 mt-3 text-[9px]">
                        <span className="px-2 py-0.5 rounded-lg bg-primary/10 text-primary font-black uppercase">{resident.specialty}</span>
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-black uppercase">{resident.grade}</span>
                      </div>

                      <div className="w-full mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3 text-[11px]">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-black text-slate-400 uppercase">Sede:</span>
                          <span className="font-bold text-slate-600 dark:text-slate-300">{resident.uni}</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-black text-slate-400 uppercase">Rotación:</span>
                          <span className="font-bold text-slate-600 dark:text-slate-300 truncate max-w-[120px]">{resident.currentArea}</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-black text-slate-400 uppercase">Desempeño:</span>
                          <span className={`font-black ${resident.score >= 17 ? 'text-emerald-500' : 'text-primary'}`}>{resident.score}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setSelectedResident(resident)}
                        className="w-full mt-6 py-3 bg-slate-900 dark:bg-slate-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-primary transition-all shadow-lg active:scale-95"
                      >
                        Ver Ficha Técnica
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Paginación */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2 pb-8">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="size-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 disabled:opacity-30 hover:text-primary transition-all"
                >
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button key={i} onClick={() => setCurrentPage(i + 1)} className={`size-10 rounded-xl flex items-center justify-center font-black text-sm transition-all ${currentPage === i + 1 ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-primary hover:text-primary'}`}>{i + 1}</button>
                ))}
                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="size-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 disabled:opacity-30 hover:text-primary transition-all"
                >
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Sidebar Filtros */}
        {showFilters && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[60] transition-opacity duration-300" onClick={() => setShowFilters(false)} />
        )}
        <aside className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-950 z-[70] shadow-[-10px_0_30px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-in-out ${showFilters ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Contenido Sidebar Filtros (Similar al previo) */}
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">filter_list</span>
                <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase tracking-tighter italic">Filtros</h2>
              </div>
              <button onClick={() => setShowFilters(false)} className="size-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-all"><span className="material-symbols-outlined">close</span></button>
            </div>
            <div className="p-6 flex-1 space-y-8 overflow-y-auto custom-scrollbar">
              {/* Rango Académico */}
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Rango Académico</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['TODOS', 'R1', 'R2', 'R3', 'R4', 'R5'].map(r => (
                    <button 
                      key={r}
                      onClick={() => setAcademicRange(r)}
                      className={`py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tight transition-all border ${
                        academicRange === r 
                          ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent hover:border-slate-200'
                      }`}
                    >
                      {r === 'TODOS' && <span className="material-symbols-outlined text-sm mr-1 align-middle">school</span>}
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Estado Operativo */}
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Estado Operativo</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Activo / Servicio', icon: 'check_circle', color: 'text-emerald-500' },
                    { label: 'En Vacaciones', icon: 'event_busy', color: 'text-amber-500' },
                    { label: 'Rotando Externo', icon: 'flight_takeoff', color: 'text-primary' },
                    { label: 'Baja Temporal', icon: 'cancel', color: 'text-rose-500' }
                  ].map(status => (
                    <label key={status.label} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <span className={`material-symbols-outlined text-lg ${status.color}`}>{status.icon}</span>
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{status.label}</span>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={selectedStatuses.includes(status.label)}
                        onChange={() => toggleStatus(status.label)}
                        className="rounded border-slate-300 text-primary focus:ring-primary/20"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Subespecialidad */}
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Subespecialidad / Área</h4>
                <select 
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 focus:ring-primary/20 outline-none"
                >
                  <option>Cualquier Área</option>
                  <option>Neurología</option>
                  <option>Neurocirugía</option>
                  <option>Neuropediatría</option>
                  <option>Neuroradiología</option>
                </select>
              </div>

              {/* Sede Universitaria */}
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Sede Universitaria</h4>
                <div className="grid grid-cols-2 gap-3">
                  {['UNMSM', 'UPCH', 'USMP', 'UNFV'].map(uni => (
                    <label key={uni} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedUnis.includes(uni)}
                        onChange={() => toggleUni(uni)}
                        className="rounded border-slate-300 text-primary focus:ring-primary/20"
                      />
                      <span className="text-[11px] font-black text-slate-600 dark:text-white">{uni}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 space-y-4">
                <button onClick={handleApplyFilters} className="w-full py-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Aplicar Filtros</button>
                <button 
                  onClick={handleClearFilters}
                  className="w-full py-2 flex items-center justify-center gap-2 text-[9px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-all"
                >
                  <span className="material-symbols-outlined text-lg">restart_alt</span>
                  Limpiar Selección
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* FICHA TÉCNICA EXPANDIDA (Modal Full-Screen Sectioned) */}
        {selectedResident && (
          <div ref={modalRef} className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 lg:p-12 overflow-hidden">
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-500" onClick={() => setSelectedResident(null)} />
            
            <div className="relative bg-white dark:bg-slate-950 w-[95vw] h-[95vh] rounded-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in zoom-in duration-500 flex flex-col border border-white/10">
              
              {/* Header Modal Expandido */}
              <div className="shrink-0 px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900/50 backdrop-blur-xl sticky top-0 z-20">
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">badge</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic leading-none">Ficha Técnica del Residente</h2>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Expediente Académico e Histórico INCN</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => {
                      localStorage.setItem('printResidentData', JSON.stringify(selectedResident));
                      window.open('/residentes/imprimir', '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-black uppercase text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm"
                  >
                    <span className="material-symbols-outlined text-sm">print</span> Imprimir Ficha
                  </button>
                  {/* Botón de Pantalla Completa Real */}
                  <button 
                    onClick={toggleFullScreen}
                    className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-sm"
                    title="Pantalla Completa"
                  >
                    <span className="material-symbols-outlined">fullscreen</span>
                  </button>
                  {/* Botón de Cerrar Modal */}
                  <button onClick={() => setSelectedResident(null)} className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              </div>

              {/* Contenido del Modal (Perfil Completo Integrado) */}
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50 dark:bg-slate-950 transition-all duration-300">
                <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  
                  {/* Hero Section: Perfil */}
                  <header className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
                    <div className="relative z-10 shrink-0">
                      <div className="size-32 rounded-3xl rotate-3 bg-primary p-1 shadow-2xl shadow-primary/20">
                        <div className="w-full h-full rounded-[20px] overflow-hidden bg-slate-200 border-2 border-white dark:border-slate-900">
                          <img alt="Residente" className="w-full h-full object-cover" src={selectedResident.img} />
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 z-10 text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4 justify-center md:justify-start">
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{selectedResident.name}</h1>
                        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/20">{selectedResident.grade || 'Residente'} — Promoción {selectedResident.promotion?.split(' - ')[0] || ''}</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-slate-500 font-bold text-xs uppercase tracking-tighter">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">medical_information</span>
                          Especialidad: {selectedResident.specialty}
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">badge</span>
                          CMP: {selectedResident.cmp || '123456'}
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">apartment</span>
                          Procedencia: {selectedResident.uni}
                        </div>
                      </div>
                    </div>
                  </header>

                    {/* Secciones de Datos Personales y Académicos (Restaurado) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Datos de Contacto */}
                      <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary">contact_mail</span>
                          Contacto e Identidad
                        </h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">DNI / Identificación</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{selectedResident.dni}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Código de Residente</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{selectedResident.code}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Celular / Teléfono</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{selectedResident.phone}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Correo Institucional</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300 break-all">{selectedResident.email}</p>
                          </div>
                        </div>
                      </section>

                      {/* Formación de Pregrado */}
                      <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary">school</span>
                          Formación de Pregrado
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Título / Carrera</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{selectedResident.undergraduate?.major || 'Médico Cirujano'}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Universidad de Egreso</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{selectedResident.undergraduate?.uni || selectedResident.uni}</p>
                          </div>
                        </div>
                      </section>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                       {/* Idiomas */}
                       <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-50 dark:border-slate-800 pb-4 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px]">translate</span> Idiomas
                        </h3>
                        <div className="space-y-3">
                          {selectedResident.languages?.map((lang, i) => (
                            <div key={i} className="flex justify-between items-center">
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{lang.name}</span>
                              <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] font-black uppercase tracking-widest text-slate-500">{lang.level}</span>
                            </div>
                          )) || <p className="text-[10px] text-slate-400 italic">No registrado</p>}
                        </div>
                      </section>

                      {/* Intereses / Hobbies */}
                      <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-50 dark:border-slate-800 pb-4 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px]">sports_esports</span> Intereses
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedResident.hobbies?.map((h, i) => (
                            <span key={i} className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-lg border border-primary/10">{h}</span>
                          )) || <p className="text-[10px] text-slate-400 italic">No registrado</p>}
                        </div>
                      </section>

                      {/* Investigación */}
                      <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-50 dark:border-slate-800 pb-4 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px]">biotech</span> Investigación
                        </h3>
                        <div className="space-y-3">
                          {selectedResident.research?.map((rel, i) => (
                            <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                              <p className="text-[10px] font-black text-slate-800 dark:text-white leading-tight mb-1">{rel.title}</p>
                              <span className="text-[8px] font-black uppercase tracking-widest text-primary">{rel.tag}</span>
                            </div>
                          )) || <p className="text-[10px] text-slate-400 italic">Sin investigaciones registradas</p>}
                        </div>
                      </section>
                    </div>

                    {/* Historial Operativo (Full width below) */}
                    <div className="grid grid-cols-1 gap-8 pb-10">
                      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                          <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest">Historial Operativo de Rotación</h3>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left">
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                              {profileData.rotations.map((rot, idx) => (
                                <tr key={idx} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                  <td className="px-8 py-6 uppercase tracking-tighter">
                                    <p className="text-sm font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors">{rot.area}</p>
                                    <p className="text-[10px] text-slate-400 font-bold">Tutor: {rot.tutor}</p>
                                  </td>
                                  <td className="px-8 py-6 text-[10px] font-black text-slate-400">{rot.period}</td>
                                  <td className="px-8 py-6 font-black text-emerald-500 text-lg">{rot.score || '-'}</td>
                                  <td className="px-8 py-6">
                                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase ${rot.statusColor}`}>{rot.status}</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>
    </Layout>
  );
};

// Datos mock enriquecidos con todas las secciones
const residentsData = [
  {
    name: 'Dr. Ricardo Espinoza Mendoza', dni: '45678901', code: 'RE-2024-001', phone: '988 776 655', email: 'respinoza@incn.gob.pe',
    specialty: 'Neurología', grade: 'R3', uni: 'UNMSM', currentArea: 'Neurofisiología Clínica',
    period: '01 Oct — 30 Nov', score: 18.5, statusColor: 'text-green-500', statusLabel: 'Activo / Servicio',
    promotion: '2022 - 2025', cmp: '078901',
    undergraduate: { major: 'Médico Cirujano', uni: 'UNMSM' },
    languages: [{ name: 'Inglés', level: 'Avanzado' }, { name: 'Portugués', level: 'Intermedio' }],
    research: [
      { title: 'Estudio sobre Neuroinmunología en pacientes post-COVID', tag: 'Artículo Indexado' },
      { title: 'Protocolo de manejo en Ictus Isquémico', tag: 'Tesis de Postgrado' }
    ],
    hobbies: ['Fotografía Urbana', 'Música Jazz', 'Ajedrez', 'Tenis de Mesa'],
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150'
  }
].concat([...Array(19)].map((_, i) => {
  const unis = ['UNMSM', 'UPCH', 'USMP', 'UNFV'];
  const specs = ['Neurología', 'Neurocirugía', 'Neuropediatría', 'Neuroradiología'];
  return {
    name: i % 2 === 0 ? `Dra. Residente Ejemplo ${i + 2}` : `Dr. Residente Ejemplo ${i + 2}`,
    dni: `${70000000 + i}`, code: `EX-${2020 + i}-0${i}`, phone: `944 000 ${100 + i}`,
    email: `ejemplo${i + 2}@incn.gob.pe`, specialty: specs[i % 4], grade: `R${(i % 5) + 1}`,
    uni: unis[i % 4], currentArea: 'Rotación General', period: 'Ciclo Académico 2024',
    score: Number((13.5 + Math.random() * 6).toFixed(1)), statusColor: 'text-green-500', statusLabel: 'Activo / Servicio',
    promotion: '2023 - 2026', cmp: `${10000 + i}`,
    undergraduate: { major: 'Médico Cirujano', uni: unis[Math.abs(3-i) % 4] },
    languages: [{ name: 'Inglés', level: i % 3 === 0 ? 'Avanzado' : 'Intermedio' }],
    research: i % 5 === 0 ? [{ title: 'Investigación en Neurocirugía Experimental', tag: 'Proyecto Senior' }] : [],
    hobbies: ['Lectura Científica', 'Ciclismo', 'Cine Independiente'],
    img: `https://i.pravatar.cc/150?u=${i + 15}`
  };
}));
// Datos Mock para el perfil detallado del residente (Ficha completa)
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

export default Residents;
