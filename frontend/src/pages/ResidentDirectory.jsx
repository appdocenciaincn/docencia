import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ResidenciaDashboard from '../components/ResidentDnD/ResidenciaDashboard';

/**
 * Directorio General de Residentes (Activos y Ex-residentes).
 * Permite la búsqueda y filtrado por estado académico e histórico.
 */
const ResidentDirectory = () => {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [selectedResident, setSelectedResident] = useState(null); // Estado para la ficha histórica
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

  // Datos mock para el directorio (incluye egresados)
  const directoryData = [
    { 
      id: 1, name: 'Dr. Ricardo Espinoza Mendoza', grade: 'Egresado', year: '2023', uni: 'UNMSM', status: 'Ex-residente', specialty: 'Neurología', 
      img: 'https://i.pravatar.cc/150?u=1', dni: '44556677', code: 'EX-2023-001', phone: '911 222 333', email: 'respinoza.eg@incn.gob.pe',
      statusColor: 'text-slate-500', statusLabel: 'Ex-residente', promotion: '2020-2023', cmp: '085422',
      undergraduate: { major: 'Médico Cirujano', uni: 'UNMSM' },
      languages: [{ name: 'Inglés', level: 'Avanzado' }],
      hobbies: ['Fotografía', 'Ajedrez'],
      research: [{ title: 'Avances en Neuroimagen Funcional', tag: 'Artículo' }]
    },
    { 
      id: 2, name: 'Dra. Maria Fernanda Salas', grade: 'R3', year: '2024', uni: 'UPCH', status: 'Activo', specialty: 'Neurocirugía', 
      img: 'https://i.pravatar.cc/150?u=2', dni: '70809010', code: 'RE-2024-002', phone: '944 555 666', email: 'msalas@incn.gob.pe',
      statusColor: 'text-green-500', statusLabel: 'Activo / Servicio', promotion: '2021-2024', cmp: '099824',
      undergraduate: { major: 'Médico Cirujano', uni: 'UPCH' },
      languages: [{ name: 'Inglés', level: 'Intermedio' }],
      hobbies: ['Montañismo', 'Lectura'],
      research: []
    },
    { 
      id: 3, name: 'Dr. Juan Pablo Ortiz', grade: 'R2', year: '2024', uni: 'USMP', status: 'Activo', specialty: 'Neuropediatría', 
      img: 'https://i.pravatar.cc/150?u=3', dni: '41424344', code: 'RE-2024-003', phone: '966 777 888', email: 'jortiz@incn.gob.pe',
      statusColor: 'text-green-500', statusLabel: 'Activo / Servicio', promotion: '2022-2025', cmp: '102345',
      undergraduate: { major: 'Médico Cirujano', uni: 'USMP' },
      languages: [{ name: 'Francés', level: 'Básico' }],
      hobbies: ['Ciclismo'],
      research: []
    },
    { 
      id: 4, name: 'Dra. Lucia Valenzuela', grade: 'Egresada', year: '2022', uni: 'UNFV', status: 'Ex-residente', specialty: 'Neurofisiología', 
      img: 'https://i.pravatar.cc/150?u=4', dni: '20304050', code: 'EX-2022-045', phone: '922 333 444', email: 'lvalenzuela@incn.gob.pe',
      statusColor: 'text-slate-500', statusLabel: 'Ex-residente', promotion: '2019-2022', cmp: '077651',
      undergraduate: { major: 'Médico Cirujano', uni: 'UNFV' },
      languages: [{ name: 'Inglés', level: 'Avanzado' }, { name: 'Alemán', level: 'Básico' }],
      hobbies: ['Violín', 'Pintura'],
      research: [{ title: 'Tratamientos en Epilepsia Refractaria', tag: 'Publicación' }]
    },
    { 
      id: 5, name: 'Dr. Carlos Mendoza', grade: 'R1', year: '2024', uni: 'UNMSM', status: 'Activo', specialty: 'Neurología Clínica', 
      img: 'https://i.pravatar.cc/150?u=5', dni: '50607080', code: 'RE-2024-005', phone: '933 444 555', email: 'cmendoza@incn.gob.pe',
      statusColor: 'text-green-500', statusLabel: 'Activo / Servicio', promotion: '2023-2026', cmp: '112233',
      undergraduate: { major: 'Médico Cirujano', uni: 'UNMSM' },
      languages: [{ name: 'Inglés', level: 'Intermedio' }],
      hobbies: ['Fútbol'],
      research: []
    },
  ];

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden relative">
        
        {/* Header de Módulo */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-6 shrink-0 shadow-sm z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none italic">Directorio</h1>
              <p className="text-[11px] text-slate-500 font-medium">Historial completo de especialistas formados en el Instituto Nacional de Ciencias Neurológicas.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/residentes')}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-slate-50 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Cerrar Directorio
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:scale-[1.02] shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-[18px]">download</span>
                Descargar Padron
              </button>
            </div>
          </div>
        </div>

        {/* Barra de Filtros Rápidos */}
        <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-8 py-4 flex flex-wrap items-center gap-6 z-10">
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
            <input 
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none focus:ring-1 focus:ring-primary/20 transition-all font-medium" 
              placeholder="Buscar por nombre, especialidad o año..." 
              type="text"
            />
          </div>

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

          <div className="flex gap-2 text-[10px] font-black uppercase tracking-widest">
            {['Todos', 'Activo', 'Ex-residente', 'Baja'].map((status) => (
              <button 
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-1.5 rounded-lg border transition-all ${
                  filterStatus === status 
                    ? 'bg-primary/10 text-primary border-primary/20' 
                    : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-100 dark:border-slate-800 hover:border-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Listado Principal */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto space-y-4">
            {directoryData.filter(d => filterStatus === 'Todos' || d.status === filterStatus).map((res) => (
              <div key={res.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-primary/30 group transition-all">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="size-16 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 grayscale group-hover:grayscale-0 transition-all duration-500 rotate-2 group-hover:rotate-0 cursor-pointer" onClick={() => setSelectedResident(res)}>
                    <img src={res.img} alt={res.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-sm font-black text-slate-800 dark:text-white mb-1 group-hover:text-primary transition-colors leading-none italic cursor-pointer" onClick={() => setSelectedResident(res)}>{res.name}</h3>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2 items-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{res.specialty}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{res.uni}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">Promoción {res.year}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      res.status === 'Activo' 
                        ? 'text-green-600 bg-green-50 border-green-100' 
                        : 'text-slate-500 bg-slate-50 border-slate-100'
                    }`}>
                      {res.status}
                    </span>
                    <button 
                      onClick={() => setSelectedResident(res)}
                      className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline decoration-primary/30 underline-offset-4"
                    >
                      Ver Ficha Histórica
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="py-8 text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fin del historial cargado</p>
            </div>
          </div>
        </main>
        {/* Modal Vista Previa del Residente (Ficha Técnica) */}
        {selectedResident && (
          <div ref={modalRef} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-500" onClick={() => setSelectedResident(null)} />
            
            <div className="relative bg-white dark:bg-slate-950 w-[95vw] h-[95vh] rounded-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in zoom-in duration-500 flex flex-col border border-white/10">
              
              {/* Header Modal Expandido */}
              <div className="shrink-0 px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900/50 backdrop-blur-xl sticky top-0 z-20">
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">badge</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic leading-none">Ficha Técnica Histórica</h2>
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
                        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/20">{selectedResident.grade || 'Residente'}</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-slate-500 font-bold text-xs uppercase tracking-tighter">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">medical_information</span>
                          Especialidad: {selectedResident.specialty}
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">badge</span>
                          CMP: {selectedResident.cmp || '12345-RE'}
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <span className="material-symbols-outlined text-primary text-lg">apartment</span>
                          Procedencia: {selectedResident.uni}
                        </div>
                      </div>
                    </div>
                  </header>

                  <div className="space-y-8">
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
          </div>
        )}
      </div>
    </Layout>
  );
};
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

export default ResidentDirectory;
