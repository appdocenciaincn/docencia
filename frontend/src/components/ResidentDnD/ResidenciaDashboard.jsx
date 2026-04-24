import React, { useState, useCallback } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import Swal from 'sweetalert2';
import { curriculas } from '../../data/curriculas';
import CourseBank from './CourseBank';
import TimelineGrid from './TimelineGrid';

const ResidenciaDashboard = ({ resident }) => {
  const [assignments, setAssignments] = useState(resident.rotationsAssignments || []);
  const [activeItem, setActiveItem] = useState(null);
  
  // Normalización de especialidad (Case-Insensitive)
  const availableSpecialties = Object.keys(curriculas);
  const matchedKey = availableSpecialties.find(s => s.toLowerCase() === (resident.specialty?.toLowerCase() || "")) || "Neurología";
  const specialtyData = curriculas[matchedKey];

  const baseRules = specialtyData.universidades[resident.uni] || specialtyData.universidades["UNMSM"];
  
  // Lógica de Vacaciones: Total de años - 1 (No se puede en R1)
  // El número de vacaciones programables es el total de la residencia menos el primer año
  const numVacations = Math.max(0, specialtyData.duracion_anios - 1);
  
  const vacationRules = Array.from({ length: numVacations }, (_, i) => ({
    id: `vac-${i+1}`,
    nombre: `Vacación ${i+1}`,
    max_meses: 1,
    anios_permitidos: Array.from({ length: specialtyData.duracion_anios - 1 }, (_, k) => k + 2),
    color: "bg-emerald-500 shadow-emerald-200",
    isVacation: true
  }));

  const rules = [...baseRules, ...vacationRules];
  const duration = specialtyData.duracion_anios;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = useCallback((event) => {
    const { active } = event;
    let courseId = '';
    if (active.id.toString().startsWith('move:')) {
      courseId = active.id.split(':')[1];
    } else {
      courseId = active.id;
    }
    const courseRule = rules.find(r => r.id === courseId);
    setActiveItem(courseRule);
  }, [rules]);

  const handleDragEnd = useCallback((event) => {
    const { active, over } = event;
    setActiveItem(null);
    if (!over) return;

    const [destYear, destMonth] = over.id.split('-').map(Number);
    let courseId = '';
    let isMove = false;
    let originalPos = null;

    if (active.id.toString().startsWith('move:')) {
      const parts = active.id.split(':');
      courseId = parts[1];
      originalPos = { year: Number(parts[2]), month: Number(parts[3]) };
      isMove = true;
    } else {
      courseId = active.id;
    }

    const courseRule = rules.find(r => r.id === courseId);
    if (!courseRule) return;

    // Validación de Año Académico
    if (!courseRule.anios_permitidos.includes(destYear)) {
      Swal.fire({
        icon: 'error',
        title: 'Rotación no permitida',
        html: `La universidad establece que <b>${courseRule.nombre}</b> solo se puede realizar en el año R${courseRule.anios_permitidos.join(' o R')}.`,
        confirmButtonColor: '#b91c1c',
        target: document.fullscreenElement || document.body,
        customClass: {
          popup: 'rounded-[2rem] border-none shadow-2xl font-sans',
          confirmButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4'
        }
      });
      return;
    }

    // Validación de Límites si es NUEVA asignación (o si movemos a un slot ocupado por OTRO curso)
    const slotBusy = assignments.find(a => a.year === destYear && a.month === destMonth);
    
    if (!isMove) {
      const alreadyAssignedCount = assignments.filter(a => a.id === courseId).length;
      if (alreadyAssignedCount >= courseRule.max_meses) {
        Swal.fire({
          icon: 'warning',
          title: 'Límite Curricular',
          text: `El currículo indica un máximo de ${courseRule.max_meses} mes(es) para ${courseRule.nombre}.`,
          confirmButtonColor: '#f59e0b',
          target: document.fullscreenElement || document.body,
          customClass: {
            popup: 'rounded-[2rem] border-none shadow-2xl font-sans',
            confirmButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4'
          }
        });
        return;
      }
    }

    // Ejecutar lógica de intercambio o reemplazo
    setAssignments(prev => {
      let next = [...prev];
      const slotBusy = next.find(a => a.year === destYear && a.month === destMonth);

      if (isMove && originalPos) {
        // ESCENARIO: Relocalización (Slot A -> Slot B)
        if (slotBusy) {
          // Si el destino está ocupado, intentamos intercambiar
          // Validar si el ocupante (B) puede ir al origen (A)
          if (!slotBusy.anios_permitidos.includes(originalPos.year)) {
            Swal.fire({
              icon: 'warning',
              title: 'Intercambio no permitido',
              text: `${slotBusy.nombre} no está permitido en el año R${originalPos.year}.`,
              confirmButtonColor: '#f59e0b',
              target: document.fullscreenElement || document.body,
            });
            return prev;
          }
          // Realizar intercambio
          next = next.filter(a => !(a.year === originalPos.year && a.month === originalPos.month));
          next = next.filter(a => !(a.year === destYear && a.month === destMonth));
          return [
            ...next, 
            { ...courseRule, year: destYear, month: destMonth },
            { ...slotBusy, year: originalPos.year, month: originalPos.month }
          ];
        } else {
          // Destino vacío: movimiento simple
          next = next.filter(a => !(a.year === originalPos.year && a.month === originalPos.month));
          return [...next, { ...courseRule, year: destYear, month: destMonth }];
        }
      } else {
        // ESCENARIO: Desde el Banco (Banco -> Slot B)
        // Validar límite curricular del nuevo item
        const alreadyAssignedCount = prev.filter(a => a.id === courseId).length;
        if (alreadyAssignedCount >= courseRule.max_meses) {
          Swal.fire({
            icon: 'warning',
            title: 'Límite Curricular',
            text: `Máximo ${courseRule.max_meses} mes(es) para ${courseRule.nombre}.`,
            target: document.fullscreenElement || document.body,
          });
          return prev;
        }
        // Reemplazar lo que haya en destino (el reemplazado vuelve al banco automáticamente)
        next = next.filter(a => !(a.year === destYear && a.month === destMonth));
        return [...next, { ...courseRule, year: destYear, month: destMonth }];
      }
    });

  }, [rules, assignments]);

  const removeAssignment = (year, month) => {
    setAssignments(prev => prev.filter(a => !(a.year === year && a.month === month)));
  };

  const handleRequestChange = async () => {
    const { value: formValues } = await Swal.fire({
      title: 'SOLICITUD DE CAMBIO',
      html:
        '<div class="text-left space-y-4 p-2">' +
        '  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1 ml-2">Tipo de Ajuste</label>' +
        '  <select id="swal-type" class="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-xs font-bold outline-none mb-4 appearance-none">' +
        '    <option value="reubicacion">Reubicación de Mes</option>' +
        '    <option value="intercambio">Intercambio de Rotación</option>' +
        '    <option value="nueva">Nueva Rotación / Electiva</option>' +
        '    <option value="otro">Otro</option>' +
        '  </select>' +
        '  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1 ml-2">Descripción del Cambio</label>' +
        '  <textarea id="swal-desc" class="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-xs font-bold outline-none h-24 no-scrollbar" placeholder="Detalle los meses y módulos a modificar..."></textarea>' +
        '</div>',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'ENVIAR SOLICITUD',
      cancelButtonText: 'CANCELAR',
      confirmButtonColor: '#aa0024',
      reverseButtons: true,
      target: document.fullscreenElement || document.body,
      customClass: {
        popup: 'rounded-[1.5rem] border-none shadow-2xl font-sans',
        confirmButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4',
        cancelButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4 bg-slate-100 text-slate-400'
      },
      preConfirm: () => {
        const desc = document.getElementById('swal-desc').value;
        if (!desc) {
          Swal.showValidationMessage('Por favor detalle el cambio solicitado');
          return false;
        }
        return {
          type: document.getElementById('swal-type').value,
          desc: desc
        }
      }
    });

    if (formValues) {
      Swal.fire({
        icon: 'success',
        title: 'ENVIADO CORRECTAMENTE',
        text: 'La propuesta ha sido enviada a la Unidad de Docencia para su validación.',
        confirmButtonColor: '#059669',
        target: document.fullscreenElement || document.body,
        customClass: {
          popup: 'rounded-[1.5rem] border-none shadow-2xl font-sans',
          confirmButton: 'rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-4'
        }
      });
    }
  };

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="space-y-8">
        
        {/* FILA SUPERIOR: Cards de Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-2xl relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Resumen de Progreso</p>
              <div className="text-right">
                <p className="text-[8px] font-black text-slate-500 uppercase">Periodo de Residencia</p>
                <p className="text-[10px] font-black text-emerald-400">JUN 2023 — MAY 2026</p>
              </div>
            </div>
            
            <div className="flex items-end justify-between mb-4">
              <span className="text-4xl font-black leading-none italic">{resident.progress || 38}%</span>
              <span className="text-[10px] font-black uppercase text-emerald-400 mb-1 tracking-widest">En fecha</span>
            </div>
            
            <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full transition-all duration-1000"
                style={{ width: `${resident.progress || 38}%` }}
              ></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
              <div>
                <p className="text-[8px] font-black text-slate-500 uppercase mb-1">Rotado</p>
                <p className="text-base font-black italic">14 <span className="text-[9px] opacity-40 not-italic uppercase font-bold">M</span></p>
              </div>
              <div>
                <p className="text-[8px] font-black text-slate-500 uppercase mb-1 text-right">Pendiente</p>
                <p className="text-base font-black italic text-right">22 <span className="text-[9px] opacity-40 not-italic uppercase font-bold">M</span></p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between group overflow-hidden relative">
            <div className="absolute -right-4 -top-4 size-20 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all"></div>
            <div>
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Control de Solicitudes</h3>
              <p className="text-xs font-black text-slate-800 dark:text-white uppercase italic tracking-tighter mb-6">Gestión de Cambios Curriculares</p>
            </div>
            
            <div className="space-y-4">
               <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-amber-500 text-sm">info</span>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">Estado de Planificación</span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 leading-tight">Cualquier modificación al plan base requiere aprobación de la Jefatura de Docencia para su vigencia oficial.</p>
               </div>

               <button 
                onClick={handleRequestChange}
                className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
               >
                 <span className="material-symbols-outlined text-lg">edit_document</span>
                 Solicitar Cambio de Plan
               </button>
            </div>
          </div>
        </div>

        {/* FILA INFERIOR: Timeline y Módulos */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <TimelineGrid 
              duration={duration} 
              assignments={assignments} 
              onRemoveAssignment={removeAssignment}
              activeItem={activeItem}
            />
          </div>
          <div className="lg:col-span-1">
            <CourseBank 
              courses={rules} 
              assignments={assignments}
            />
          </div>
        </div>

      </div>
    </DndContext>
  );
};

export default ResidenciaDashboard;
