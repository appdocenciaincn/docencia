import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * CoordinacionTutores.jsx
 * Gestion de Tutores Academicos por Universidad.
 * Permite listar tutores y asignarles residentes.
 */
const CoordinacionTutores = () => {
  // Datos simulados de residentes
  const [residentes, setResidentes] = useState([
    { id: 1, name: 'Dr. Quispe Ortiz, Arnaldo', grade: 'R1', specialty: 'Neurologia', tutorId: 1 },
    { id: 2, name: 'Dra. Mendez Riva, Lucia', grade: 'R2', specialty: 'Neurologia', tutorId: 1 },
    { id: 3, name: 'Dr. Huaman Soto, Carlos', grade: 'R3', specialty: 'Neurologia', tutorId: 2 },
    { id: 4, name: 'Dra. Flores Vega, Maria', grade: 'R1', specialty: 'Neurologia', tutorId: null },
    { id: 5, name: 'Dr. Sanchez Ruiz, Pedro',  grade: 'R4', specialty: 'Neurocirugia', tutorId: null },
    { id: 6, name: 'Dra. Perez Lopez, Ana',    grade: 'R2', specialty: 'Neurologia', tutorId: null },
  ]);

  const [tutores, setTutores] = useState([
    { id: 1, name: 'Dr. Ricardo Palma', specialty: 'Neurologia Vascular', residents: 2, status: 'Activo', email: 'r.palma@unmsm.edu.pe' },
    { id: 2, name: 'Dra. Elsa Galarza', specialty: 'Neuropediatria', residents: 1, status: 'Activo', email: 'e.galarza@unmsm.edu.pe' },
    { id: 3, name: 'Dr. Alberto Barton', specialty: 'Neurocirugia', residents: 0, status: 'Disponible', email: 'a.barton@unmsm.edu.pe' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showListModal, setShowListModal] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState(null);

  const [newTutor, setNewTutor] = useState({
    paternalSurname: '',
    maternalSurname: '',
    name: '',
    specialty: 'Neurologia',
    cmp: '',
    rne: '',
    dni: '',
    email: ''
  });

  const university = "UNMSM";

  const handleRegisterTutor = (e) => {
    e.preventDefault();
    const tutorId = tutores.length + 1;
    const fullName = `Dr. ${newTutor.paternalSurname} ${newTutor.maternalSurname}, ${newTutor.name}`;
    
    setTutores([...tutores, {
      id: tutorId,
      name: fullName,
      specialty: newTutor.specialty,
      residents: 0,
      status: 'Disponible',
      email: newTutor.email
    }]);
    
    setShowModal(false);
    setNewTutor({ paternalSurname: '', maternalSurname: '', name: '', specialty: 'Neurologia', cmp: '', rne: '', dni: '', email: '' });
  };

  const openAssignModal = (tutor) => {
    setSelectedTutor(tutor);
    setShowAssignModal(true);
  };

  const openListModal = (tutor) => {
    setSelectedTutor(tutor);
    setShowListModal(true);
  };

  const handleToggleAssignment = (resId) => {
    setResidentes(prev => prev.map(r => {
      if (r.id === resId) {
        // Si ya estaba asignado a este tutor, lo removemos. Si no, lo asignamos.
        const isCurrentlyAssignedToThisTutor = r.tutorId === selectedTutor.id;
        return { ...r, tutorId: isCurrentlyAssignedToThisTutor ? null : selectedTutor.id };
      }
      return r;
    }));

    // Actualizar contador en tutores
    setTutores(prev => prev.map(t => {
      if (t.id === selectedTutor.id) {
        const res = residentes.find(r => r.id === resId);
        const willBeAssigned = res.tutorId !== t.id;
        return { ...t, residents: willBeAssigned ? t.residents + 1 : t.residents - 1 };
      }
      return t;
    }));
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden relative">
        {/* Header */}
        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-black uppercase tracking-tighter border border-primary/20">Gestion Academica</span>
                  <span className="text-slate-400 text-xs font-bold">•</span>
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-widest text-[9px]">{university}</span>
                </div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
                  Tutores <span className="text-primary">Academicos</span>
                </h1>
              </div>
              <button 
                onClick={() => setShowModal(true)}
                className="flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-lg">person_add</span>
                Registrar Tutor
              </button>
            </div>
          </div>
        </div>

        {/* Toolbar & Filter */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/50">
          <div className="max-w-7xl mx-auto flex items-center gap-4">
            <div className="relative flex-1 group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors text-xl">search</span>
              <input 
                type="text" 
                placeholder="Buscar por nombre o especialidad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-6 py-2.5 bg-white dark:bg-slate-900 border-none rounded-xl text-xs font-bold shadow-sm focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-y-auto no-scrollbar">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {tutores.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.specialty.toLowerCase().includes(searchTerm.toLowerCase())).map((tutor) => (
                <div key={tutor.id} className="group bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden flex flex-col">
                  {/* Card Header Compact */}
                  <div className="p-5 pb-0 flex justify-between items-start">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center text-slate-400 group-hover:scale-105 transition-transform duration-300">
                      <span className="material-symbols-outlined text-2xl">school</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      tutor.status === 'Activo' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                    }`}>
                      {tutor.status}
                    </span>
                  </div>

                  {/* Card Body Compact */}
                  <div className="p-5 flex-1">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-0.5 group-hover:text-primary transition-colors uppercase italic tracking-tighter">{tutor.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{tutor.specialty}</p>
                    
                    <div className="flex items-center gap-3 py-3 px-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                      <div className="flex-1">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter mb-0.5">Residentes a cargo</p>
                        <p className="text-xl font-black text-slate-800 dark:text-white leading-none">{tutor.residents}</p>
                      </div>
                      <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
                      <div className="flex-1 text-right">
                        <button 
                          onClick={() => openListModal(tutor)}
                          className="text-[9px] font-black text-primary uppercase tracking-widest hover:underline"
                        >
                          Ver Lista
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Compact */}
                  <div className="p-3 bg-slate-50/50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                    <button 
                      onClick={() => openAssignModal(tutor)}
                      className="flex-1 py-2 bg-white dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm">person_add</span>
                      Asignar
                    </button>
                    <button className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 hover:text-red-500 border border-slate-200 dark:border-slate-700 transition-all">
                      <span className="material-symbols-outlined text-sm">mail</span>
                    </button>
                  </div>
                </div>
              ))}

              {/* Add New Tutor Card Compact */}
              <button 
                onClick={() => setShowModal(true)}
                className="bg-slate-50/50 dark:bg-slate-900/50 rounded-[1.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800 p-5 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform duration-300">add_circle</span>
                <span className="text-[10px] font-black uppercase tracking-widest">Anadir Tutor</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal de Registro */}
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
              onClick={() => setShowModal(false)}
            ></div>
            
            <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-300">
              {/* Modal Header */}
              <div className="bg-primary p-6 text-white relative">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl">
                    <span className="material-symbols-outlined text-xl">person_add</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-tighter italic leading-none">Registrar Nuevo Tutor</h2>
                    <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-1">Datos del mentor academico</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowModal(false)}
                  className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleRegisterTutor} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">Apellido Paterno</label>
                    <input 
                      type="text" required placeholder="Ej. Palma"
                      value={newTutor.paternalSurname}
                      onChange={(e) => setNewTutor({...newTutor, paternalSurname: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">Apellido Materno</label>
                    <input 
                      type="text" required placeholder="Ej. Soriano"
                      value={newTutor.maternalSurname}
                      onChange={(e) => setNewTutor({...newTutor, maternalSurname: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">Nombres</label>
                  <input 
                    type="text" required placeholder="Ej. Ricardo Alberto"
                    value={newTutor.name}
                    onChange={(e) => setNewTutor({...newTutor, name: e.target.value})}
                    className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">Especialidad</label>
                    <select 
                      value={newTutor.specialty}
                      onChange={(e) => setNewTutor({...newTutor, specialty: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer appearance-none"
                    >
                      <option>Neurologia</option>
                      <option>Neurocirugia</option>
                      <option>Neuropediatria</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">DNI</label>
                    <input 
                      type="text" required maxLength={8} placeholder="00000000"
                      value={newTutor.dni}
                      onChange={(e) => setNewTutor({...newTutor, dni: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">CMP</label>
                    <input 
                      type="text" required placeholder="0000"
                      value={newTutor.cmp}
                      onChange={(e) => setNewTutor({...newTutor, cmp: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">RNE</label>
                    <input 
                      type="text" required placeholder="0000"
                      value={newTutor.rne}
                      onChange={(e) => setNewTutor({...newTutor, rne: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-3">Correo</label>
                    <input 
                      type="email" required placeholder="ejemplo@unmsm.edu.pe"
                      value={newTutor.email}
                      onChange={(e) => setNewTutor({...newTutor, email: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancelar</button>
                  <button type="submit" className="flex-[2] py-3 bg-primary text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Guardar</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal de Asignacion de Residentes */}
        {showAssignModal && selectedTutor && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAssignModal(false)}></div>
            <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="bg-slate-900 p-6 text-white relative flex items-center gap-4">
                <div className="p-2.5 bg-white/10 rounded-xl"><span className="material-symbols-outlined text-xl">group_add</span></div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tighter italic leading-none">Asignar Residentes</h2>
                  <p className="text-white/70 text-[9px] font-black uppercase tracking-widest mt-1">Tutor: {selectedTutor.name}</p>
                </div>
                <button onClick={() => setShowAssignModal(false)} className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"><span className="material-symbols-outlined text-sm">close</span></button>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-3 max-h-[40vh] overflow-y-auto no-scrollbar pr-1">
                  {residentes.map((res) => (
                    <div key={res.id} className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-slate-400"><span className="material-symbols-outlined text-lg">person</span></div>
                        <div>
                          <p className="text-xs font-black text-slate-900 dark:text-white uppercase italic">{res.name}</p>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{res.grade} — {res.specialty}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleToggleAssignment(res.id)}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                          res.tutorId === selectedTutor.id 
                          ? 'bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white' 
                          : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        {res.tutorId === selectedTutor.id ? 'Remover' : 'Asignar'}
                      </button>
                    </div>
                  ))}
                </div>
                <button onClick={() => setShowAssignModal(false)} className="w-full py-3.5 bg-slate-900 text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-xl hover:scale-[1.01] transition-all">Finalizar</button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Lista de Residentes a Cargo */}
        {showListModal && selectedTutor && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowListModal(false)}></div>
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="bg-primary p-6 text-white relative flex items-center gap-4">
                <div className="p-2.5 bg-white/10 rounded-xl"><span className="material-symbols-outlined text-xl">list</span></div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tighter italic leading-none">Residentes a Cargo</h2>
                  <p className="text-white/70 text-[9px] font-black uppercase tracking-widest mt-1">Tutor: {selectedTutor.name}</p>
                </div>
                <button onClick={() => setShowListModal(false)} className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"><span className="material-symbols-outlined text-sm">close</span></button>
              </div>

              <div className="p-6">
                <div className="space-y-2 max-h-[40vh] overflow-y-auto no-scrollbar">
                  {residentes.filter(r => r.tutorId === selectedTutor.id).length > 0 ? (
                    residentes.filter(r => r.tutorId === selectedTutor.id).map((res) => (
                      <div key={res.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center text-primary text-xs font-black italic">{res.grade}</div>
                        <div>
                          <p className="text-xs font-black text-slate-900 dark:text-white uppercase italic">{res.name}</p>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{res.specialty}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                        <span className="material-symbols-outlined text-slate-300 text-4xl mb-2">person_off</span>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">No hay residentes asignados</p>
                    </div>
                  )}
                </div>
                <button onClick={() => setShowListModal(false)} className="w-full mt-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cerrar</button>
              </div>
            </div>
          </div>
        )}

        {/* Auditoria Footer */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-50">Instituto Nacional de Ciencias Neurologicas — Gestion Universitaria {university}</p>
        </div>
      </div>
    </Layout>
  );
};

export default CoordinacionTutores;
