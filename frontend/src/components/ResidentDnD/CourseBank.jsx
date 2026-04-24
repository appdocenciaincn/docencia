import React from 'react';
import { useDraggable } from '@dnd-kit/core';

const DraggableCourse = ({ course, remaining }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: course.id,
    disabled: remaining <= 0,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        px-4 py-2 rounded-xl text-[10px] font-black uppercase text-white shadow-lg transition-all cursor-grab active:cursor-grabbing flex items-center justify-between gap-3
        ${course.color}
        ${isDragging ? 'opacity-50 scale-95' : 'hover:scale-105'}
        ${remaining <= 0 ? 'opacity-20 grayscale pointer-events-none' : ''}
      `}
    >
      <span>{course.nombre}</span>
      <div className="size-5 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-[8px] font-black border border-white/30">
        {remaining}
      </div>
    </div>
  );
};

const CourseBank = ({ courses, assignments }) => {
  const rotations = courses.filter(c => !c.isVacation);
  const vacations = courses.filter(c => c.isVacation);

  const renderSection = (title, items) => (
    <div className="mb-8 last:mb-0">
      <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const used = assignments.filter(a => a.id === item.id).length;
          const remaining = item.max_meses - used;
          return (
            <DraggableCourse 
              key={item.id} 
              course={item} 
              remaining={remaining} 
            />
          );
        })}
        {items.length === 0 && (
          <p className="text-[9px] font-bold text-slate-300 dark:text-slate-700 italic uppercase">No disponible para este año</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="mb-6 pb-4 border-b border-slate-50 dark:border-slate-800">
         <h2 className="text-[13px] font-black text-slate-900 dark:text-white uppercase tracking-widest italic">Módulos de Gestión</h2>
      </div>
      
      {renderSection("Rotaciones Disponibles", rotations)}
      {renderSection("Vacaciones Programables", vacations)}
    </div>
  );
};

export default CourseBank;
