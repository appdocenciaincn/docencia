import React from 'react';
import Layout from '../components/Layout';
import Swal from 'sweetalert2';

/**
 * JefaturaRotaciones.jsx
 * Monitoreo anual de residentes rotantes para el Jefe de Servicio.
 * Vista bento de meses con conteo de niveles (R1, R2, R3).
 */
const JefaturaRotaciones = () => {
  const [data, setData] = React.useState([
    { 
      name: 'Enero', label: '4/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' },
        { name: 'Dra. M. Espinoza', level: 'R3', type: 'internal' }
      ], 
      dist: '1 R1, 2 R2, 1 R3' 
    },
    { 
      name: 'Febrero', label: '3/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' }
      ], 
      dist: '1 R1, 1 R2, 1 R3' 
    },
    { 
      name: 'Marzo', label: '6/6 COMPLETO', status: 'full', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. M. Espinoza', level: 'R3', type: 'internal' },
        { name: 'Dr. L. Torres', level: 'R1', type: 'external' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' },
        { name: 'Dra. S. Castro', level: 'R3', type: 'internal' }
      ], 
      dist: '2 R1, 2 R2, 2 R3' 
    },
    { 
      name: 'Abril', label: '7/6 SOBRECUPO', status: 'over', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. M. Espinoza', level: 'R3', type: 'internal' },
        { name: 'Dr. L. Torres', level: 'R1', type: 'external' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' },
        { name: 'Dra. S. Castro', level: 'R3', type: 'internal' },
        '+1 pendiente'
      ], 
      dist: '3 R1, 2 R2, 2 R3' 
    },
    { 
      name: 'Mayo', label: '4/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. S. Castro', level: 'R3', type: 'internal' },
        { name: 'Dra. V. Salas', level: 'R1', type: 'internal' },
        { name: 'Dr. P. Ruiz', level: 'R1', type: 'external' },
        { name: 'Dra. A. Vera', level: 'R3', type: 'internal' }
      ], 
      dist: '1 R1, 1 R2, 2 R3' 
    },
    { 
      name: 'Junio', label: '4/6 INCOMPLETO', status: 'incomplete', capacity: 6, current: true,
      residents: [
        { name: 'Dra. F. Meza', level: 'R1', type: 'internal' },
        { name: 'Dr. G. Ortiz', level: 'R2', type: 'internal' },
        { name: 'Dr. R. Pérez', level: 'R1', type: 'external' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' }
      ], 
      dist: '1 R1, 2 R2, 1 R3' 
    },
    { name: 'Julio', label: '0/6 VACÍO', status: 'empty', residents: [], dist: '', capacity: 6 },
    { 
      name: 'Agosto', label: '2/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dra. F. Meza', level: 'R1', type: 'internal' },
        { name: 'Dr. G. Ortiz', level: 'R2', type: 'internal' }
      ], 
      dist: '1 R1, 1 R2, 0 R3' 
    },
    { 
      name: 'Septiembre', label: '3/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' }
      ], 
      dist: '1 R1, 1 R2, 1 R3' 
    },
    { 
      name: 'Octubre', label: '3/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' }
      ], 
      dist: '1 R1, 1 R2, 1 R3' 
    },
    { 
      name: 'Noviembre', label: '5/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. S. Castro', level: 'R3', type: 'internal' },
        { name: 'Dra. V. Salas', level: 'R1', type: 'internal' },
        { name: 'Dr. P. Ruiz', level: 'R1', type: 'internal' },
        { name: 'Dra. A. Vera', level: 'R3', type: 'internal' },
        { name: 'Dra. F. Meza', level: 'R1', type: 'external' }
      ], 
      dist: '2 R1, 1 R2, 2 R3' 
    },
    { 
      name: 'Diciembre', label: '5/6 INCOMPLETO', status: 'incomplete', capacity: 6,
      residents: [
        { name: 'Dr. R. Pérez', level: 'R1', type: 'internal' },
        { name: 'Dra. C. Luna', level: 'R2', type: 'internal' },
        { name: 'Dr. J. Arana', level: 'R2', type: 'external' },
        { name: 'Dra. M. Espinoza', level: 'R3', type: 'internal' },
        { name: 'Dr. L. Torres', level: 'R1', type: 'internal' }
      ], 
      dist: '2 R1, 2 R2, 1 R3' 
    },
  ]);

  const badgeStyles = {
    over:    'bg-primary text-white',
    full:    'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20',
    incomplete: 'bg-amber-400 text-amber-900 shadow-sm shadow-amber-400/20',
    empty:   'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400',
  };

  const cardStyles = {
    over:    'bg-red-50/80 dark:bg-red-900/10 border-2 border-red-300 dark:border-red-900/40',
    full:    'bg-emerald-50/30 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/40 shadow-sm',
    incomplete: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm',
    empty:   'bg-slate-50 dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800 opacity-60',
  };

  const currentIndex = data.findIndex(m => m.current);

  const handleAddSpot = async (monthName) => {
    const { value: formValues } = await Swal.fire({
      title: 'HABILITAR CUPO EXTRA',
      html:
        '<div class="text-left space-y-4 p-2">' +
        '  <p class="text-[10px] font-bold text-slate-400 uppercase mb-4 leading-tight italic">Habilitar capacidad adicional para ' + monthName.toUpperCase() + '</p>' +
        '  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1 ml-2">Motivo del Incremento</label>' +
        '  <select id="swal-reason" class="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-xs font-bold outline-none mb-4 appearance-none">' +
        '    <option value="demanda">Alta Demanda de Pacientes</option>' +
        '    <option value="contingencia">Contingencia de Personal</option>' +
        '    <option value="especial">Proyecto de Investigación / Especial</option>' +
        '  </select>' +
        '  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1 ml-2">Justificación Técnica</label>' +
        '  <textarea id="swal-just" class="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-xs font-bold outline-none h-24 no-scrollbar" placeholder="Describa la necesidad del cupo adicional..."></textarea>' +
        '</div>',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'AGREGAR CUPO',
      cancelButtonText: 'CANCELAR',
      confirmButtonColor: '#aa0024',
      reverseButtons: true,
      customClass: {
        popup: 'rounded-[1.5rem] border-none shadow-2xl font-sans',
        confirmButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4',
        cancelButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4 bg-slate-100 text-slate-400'
      },
      preConfirm: () => {
        const just = document.getElementById('swal-just').value;
        if (!just) {
          Swal.showValidationMessage('Debe proporcionar una justificación');
          return false;
        }
        return {
          reason: document.getElementById('swal-reason').value,
          justification: just
        }
      }
    });

    if (formValues) {
      setData(prev => prev.map(m => {
        if (m.name === monthName) {
          const newCapacity = m.capacity + 1;
          const newResidents = [...m.residents, 'CUPO EXTRA (HABILITADO)'];
          const occupied = newResidents.length;
          let newStatus = 'incomplete';
          let labelText = 'INCOMPLETO';
          
          if (occupied > m.capacity) {
            newStatus = 'over';
            labelText = 'SOBRECUPO';
          } else if (occupied === m.capacity) {
            newStatus = 'full';
            labelText = 'COMPLETO';
          } else if (occupied === 0) {
            newStatus = 'empty';
            labelText = 'VACÍO';
          }

          return {
            ...m,
            capacity: newCapacity,
            residents: newResidents,
            label: `${occupied}/${newCapacity} ${labelText}`,
            status: newStatus
          };
        }
        return m;
      }));

      Swal.fire({
        icon: 'success',
        title: 'CUPO HABILITADO',
        text: 'La capacidad del servicio ha sido incrementada exitosamente para este periodo.',
        confirmButtonColor: '#059669',
        customClass: {
          popup: 'rounded-[1.5rem] border-none shadow-2xl font-sans',
          confirmButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4'
        }
      });
    }
  };

  const handleRemoveSpot = (monthName, resIndex) => {
    setData(prev => prev.map(m => {
      if (m.name === monthName) {
        const newCapacity = m.capacity - 1;
        const newResidents = m.residents.filter((_, i) => i !== resIndex);
        const occupied = newResidents.length;
        
        let newStatus = 'incomplete';
        let labelText = 'INCOMPLETO';
        
        if (occupied > newCapacity) {
          newStatus = 'over';
          labelText = 'SOBRECUPO';
        } else if (occupied === newCapacity) {
          newStatus = 'full';
          labelText = 'COMPLETO';
        } else if (occupied === 0) {
          newStatus = 'empty';
          labelText = 'VACÍO';
        }

        return {
          ...m,
          capacity: newCapacity,
          residents: newResidents,
          label: `${occupied}/${newCapacity} ${labelText}`,
          status: newStatus
        };
      }
      return m;
    }));
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header Modernizado */}
        <div className="p-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 text-[10px] font-black uppercase tracking-tighter">Jefatura de Servicio</span>
              </div>
              <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
                Monitoreo de Residentes
              </h1>
            </div>
            
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-inner">
              <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">bed</span>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1 text-right">Servicio</p>
                <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase italic tracking-tight">Servicio de Neurovasculares</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Grid de Meses Informativos */}
        <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.map((month, idx) => (
              <div 
                key={idx} 
                className={`
                  p-5 rounded-2xl shadow-sm flex flex-col gap-3 transition-all relative
                  ${cardStyles[month.status]} 
                  ${month.current ? 'ring-2 ring-primary ring-offset-4 dark:ring-offset-slate-950' : ''}
                `}
              >
                {/* Cabecera de la Tarjeta */}
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-[14px] font-black uppercase tracking-wider ${month.current ? 'text-primary' : 'text-slate-800 dark:text-slate-200'}`}>
                    {month.name}
                  </span>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${badgeStyles[month.status]}`}>
                    {month.label}
                  </span>
                </div>

                {/* Lista de Residentes (Informática) */}
                <div className="space-y-1.5 min-h-[100px]">
                  {month.residents.length === 0 ? (
                    <div className="flex items-center justify-center h-20 text-slate-300 dark:text-slate-700 text-xs italic">
                      — Sin rotantes —
                    </div>
                  ) : (
                    month.residents.map((r, ri) => {
                      // Caso especial: Cupo Extra (Habilitado) - Ahora manejado como string o propiedad
                      const isExtra = typeof r === 'string' ? r.includes('CUPO EXTRA') : r.isExtra;
                      const isPending = typeof r === 'string' && r.includes('pendiente');
                      
                      if (isPending) {
                        return (
                          <div key={ri} className="text-[10px] px-2 py-1.5 rounded-lg font-bold text-slate-400 bg-slate-50 italic">
                            • {r}
                          </div>
                        );
                      }

                      if (isExtra) {
                        return (
                          <div 
                            key={ri} 
                            className="text-[10px] px-2 py-1.5 rounded-lg font-bold truncate bg-amber-500/10 text-amber-600 border border-amber-500/20 shadow-sm"
                          >
                            <div className="flex items-center justify-between w-full">
                              <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-xs">add_box</span>
                                {typeof r === 'string' ? r : 'CUPO EXTRA (HABILITADO)'}
                              </div>
                              <button 
                                onClick={() => handleRemoveSpot(month.name, ri)}
                                className="text-amber-600 hover:text-red-500 transition-colors"
                                title="Eliminar Cupo Extra"
                              >
                                <span className="material-symbols-outlined text-sm font-black">close</span>
                              </button>
                            </div>
                          </div>
                        );
                      }

                      // Residentes Reales (Internos o Externos)
                      const isExternal = r.type === 'external';
                      
                      return (
                        <div 
                          key={ri} 
                          className={`
                            text-[10px] px-2 py-1.5 rounded-lg font-bold truncate flex items-center gap-2
                            ${isExternal 
                              ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20' 
                              : (month.status === 'over' && ri >= month.capacity ? 'bg-red-500/10 text-primary border border-primary/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400')
                            }
                          `}
                        >
                          <span className={`
                            px-1 rounded text-[8px] font-black uppercase
                            ${isExternal ? 'bg-blue-600 text-white' : 'bg-slate-400 text-white'}
                          `}>
                            {r.level}
                          </span>
                          <span className="truncate">{r.name}</span>
                          {isExternal && (
                            <span className="ml-auto text-[7px] uppercase tracking-tighter opacity-70">Ext.</span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Resumen de Distribución */}
                {(month.dist || idx > currentIndex) && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/50 mt-auto">
                    {month.dist && (
                      <>
                        <p className="text-[10px] font-black uppercase text-slate-400 mb-1.5 tracking-tighter">Distribución por Nivel</p>
                        <p className="text-[11px] font-black text-slate-800 dark:text-slate-300 leading-tight italic uppercase tracking-tight mb-3">
                          {month.dist}
                        </p>
                      </>
                    )}
                    
                    {idx > currentIndex && (
                      <button 
                        onClick={() => handleAddSpot(month.name)}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all group"
                      >
                        <span className="material-symbols-outlined text-xs group-hover:scale-110 transition-transform">add_circle</span>
                        Agregar Cupo
                      </button>
                    )}
                  </div>
                )}

                {/* Indicador Periodo Actual */}
                {month.current && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-primary text-white text-[9px] font-black uppercase rounded-full shadow-lg shadow-primary/20">Periodo Actual</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-sm text-center">
             <div className="flex items-center justify-center gap-3 mb-3">
               <span className="material-symbols-outlined text-primary">info</span>
               <p className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-[0.3em]">Gestión de Capacidad y Monitoreo</p>
             </div>
             <p className="text-xs text-slate-500 font-medium max-w-2xl mx-auto">
               La capacidad operativa del servicio está configurada para 06 residentes simultáneos. 
               La información mostrada es en tiempo real basada en la planificación académica oficial aprobada por la Unidad de Docencia.
             </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JefaturaRotaciones;
