import React from 'react';
import { useDroppable, useDraggable } from '@dnd-kit/core';

// Componente para los bloques ya asignados en el calendario (Permite Relocalización)
const DraggableAssignment = ({ assignment, onRemove }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `move:${assignment.id}:${assignment.year}:${assignment.month}`,
    data: {
      type: 'move',
      assignment
    }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 50,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        w-full h-full flex flex-col items-center justify-center p-1 rounded-lg text-white font-black uppercase text-[8px] text-center cursor-move
        ${assignment.color} ${isDragging ? 'opacity-40 ring-2 ring-primary' : ''} shadow-sm group relative
      `}
    >
      {assignment.nombre}
      <button 
        onClick={(e) => { e.stopPropagation(); onRemove(); }}
        className="absolute -top-1 -right-1 size-4 bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <span className="material-symbols-outlined text-[8px] font-black">close</span>
      </button>
    </div>
  );
};

const MonthSlot = ({ year, month, assignment, onRemoveAssignment, activeItem }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: `${year}-${month}`,
  });

  // Determinar si el slot es válido para el item que se está arrastrando
  const isAllowed = activeItem ? activeItem.anios_permitidos.includes(year) : null;

  let feedbackClasses = 'border-slate-100 dark:border-slate-800';
  if (activeItem) {
    if (isAllowed) {
      feedbackClasses = isOver ? 'border-emerald-500 bg-emerald-500/20 scale-105 z-10' : 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/30 dark:bg-emerald-900/10';
    } else {
      feedbackClasses = isOver ? 'border-rose-500 bg-rose-500/20 scale-105 z-10' : 'border-rose-200 bg-rose-50/50 dark:border-rose-900/30 dark:bg-rose-900/10 opacity-60';
    }
  }

  return (
    <div
      ref={setNodeRef}
      className={`
        relative h-12 w-full rounded-xl border-2 border-dashed transition-all p-1
        ${feedbackClasses}
        ${assignment && !activeItem ? 'border-transparent bg-transparent' : 'flex items-center justify-center'}
      `}
    >
      {assignment ? (
        <DraggableAssignment 
          assignment={assignment} 
          onRemove={() => onRemoveAssignment(year, month)} 
        />
      ) : (
        <span className={`text-[7px] font-black uppercase select-none ${activeItem ? 'opacity-40' : 'text-slate-200 dark:text-slate-700'}`}>
          {isAllowed === false ? 'No' : 'vacío'}
        </span>
      )}
    </div>
  );
};

const TimelineGrid = ({ duration, assignments, onRemoveAssignment, activeItem }) => {
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 shadow-sm overflow-hidden transition-all duration-500">
      <div className="flex items-center gap-3 mb-12">
        <span className="material-symbols-outlined text-primary text-2xl">timeline</span>
        <h3 className="text-[14px] font-black text-slate-800 dark:text-white uppercase tracking-widest">Plan de Residencia Mensual</h3>
        {activeItem && (
          <div className="ml-auto flex items-center gap-4 animate-in fade-in slide-in-from-right-4">
             <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-emerald-500"></div>
                <span className="text-[8px] font-black uppercase text-slate-400">Permitido</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-rose-500"></div>
                <span className="text-[8px] font-black uppercase text-slate-400">Restringido</span>
             </div>
          </div>
        )}
      </div>

      <div className="space-y-12">
        <div className="grid grid-cols-12 gap-4">
          {months.map(m => (
            <div key={m} className="text-center text-[11px] font-black uppercase text-slate-900 dark:text-white tracking-tighter">{m}</div>
          ))}
        </div>

        {[...Array(duration)].map((_, yearIdx) => {
          const year = yearIdx + 1;
          return (
            <div key={year} className="space-y-4">
              <h4 className="text-[10px] font-black uppercase text-slate-900 dark:text-white tracking-[0.3em] mb-4">Año Académico 202{3+yearIdx} (R{year})</h4>
              <div className="grid grid-cols-12 gap-3">
                {[...Array(12)].map((_, monthIdx) => {
                  const assignment = assignments.find(a => a.year === year && a.month === monthIdx);
                  return (
                    <MonthSlot 
                      key={monthIdx} 
                      year={year} 
                      month={monthIdx} 
                      assignment={assignment}
                      onRemoveAssignment={onRemoveAssignment}
                      activeItem={activeItem}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineGrid;
