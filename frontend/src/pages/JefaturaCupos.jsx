import React, { useState } from 'react';
import Layout from '../components/Layout';

/**
 * JefaturaCupos.jsx
 * Autorización y gestión de cupos extra en el servicio.
 */
const JefaturaCupos = () => {
  const [formData, setFormData] = useState({
    month: 'Septiembre 2024',
    increment: 5,
    justification: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Solicitud de cupos extra enviada a Docencia (Simulación)');
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header */}
        <div className="p-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
           <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 text-[10px] font-black uppercase tracking-tighter">Gestión Operativa</span>
            <span className="text-slate-400 text-xs font-bold">•</span>
            <span className="text-slate-500 text-xs font-bold">Unidad de Neurología</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
            Autorización de Cupos Extra
          </h1>
          <p className="text-slate-500 text-sm mt-2 font-medium">Incremento de capacidad instalada para rotaciones clínicas excepcionales.</p>
        </div>

        <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -mr-24 -mt-24 transition-transform group-hover:scale-110 duration-700"></div>
              
              <form onSubmit={handleSubmit} className="p-12 relative z-10 space-y-10">
                <div className="flex items-center gap-4 mb-2">
                  <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">add_moderator</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-none">Nueva Solicitud de Incremento</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mes de Solicitud</label>
                    <select 
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-black uppercase tracking-widest focus:ring-2 focus:ring-primary/20 transition-all appearance-none italic"
                      value={formData.month}
                      onChange={(e) => setFormData({...formData, month: e.target.value})}
                    >
                      <option>Septiembre 2024</option>
                      <option>Octubre 2024</option>
                      <option>Noviembre 2024</option>
                      <option>Diciembre 2024</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Incremento Total</label>
                    <div className="flex items-center gap-4 px-6 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border-none">
                       <span className="text-sm font-black text-slate-400">4</span>
                       <span className="material-symbols-outlined text-primary text-sm font-bold">arrow_forward</span>
                       <input 
                         type="number" 
                         className="bg-transparent border-none p-0 focus:ring-0 text-sm font-black text-primary w-full"
                         value={formData.increment}
                         onChange={(e) => setFormData({...formData, increment: e.target.value})}
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Justificación Clínica/Académica</label>
                  <textarea 
                    className="w-full px-6 py-5 bg-slate-50 dark:bg-slate-800 border-none rounded-3xl text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all resize-none h-40"
                    placeholder="Detalle los motivos por los cuales el servicio puede absorber residentes adicionales (ej: ampliación de áreas, nuevos jefes de práctica...)"
                    value={formData.justification}
                    onChange={(e) => setFormData({...formData, justification: e.target.value})}
                  ></textarea>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-primary to-primary/80 text-white rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    <span className="material-symbols-outlined">send</span> Enviar Solicitud de Autorización
                  </button>
                  <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-6">La aprobación final depende de la capacidad instalada física auditada por OEAIDE.</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JefaturaCupos;
