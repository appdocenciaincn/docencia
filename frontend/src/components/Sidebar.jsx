import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Sidebar de navegación compartido.
 * Contraído por defecto (solo iconos, 64px). Se expande con el botón toggle.
 * Muestra tooltips personalizados (rojo con flecha) cuando está contraído.
 */
const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Estado de expansión persistido en localStorage
  const [expanded, setExpanded] = React.useState(() => {
    return localStorage.getItem('sidebar_expanded') === 'true';
  });

  const toggle = () => {
    const next = !expanded;
    setExpanded(next);
    localStorage.setItem('sidebar_expanded', String(next));
  };

  // Items de navegación principal
  const mainNav = [
    { label: 'Inicio',               icon: 'dashboard',  path: '/dashboard' },
    { label: 'Matriz de Capacidad', icon: 'grid_on',    path: '/matriz-detallada' },
    { label: 'Directorio',          icon: 'group',      path: '/residentes' },
    { label: 'Rotaciones',          icon: 'sync',       path: '/rotaciones' },
    { label: 'Vacaciones',          icon: 'event_busy', path: '/vacaciones' },
    { label: 'Reportes',            icon: 'assessment', path: '/reportes' },
    { label: 'Alertas Críticas',    icon: 'warning',    path: '/alertas',          badge: '12' },
  ];

  // Items de Coordinación Universitaria
  const coordinationNav = [
    { label: 'Coordinación Académica', icon: 'monitoring', path: '/coordinacion/control' },
    { label: 'Tutores',              icon: 'school',     path: '/coordinacion/tutores' },
  ];

  // Items de Jefatura de Servicio
  const jefaturaNav = [
    { label: 'Monitoreo Rotantes', icon: 'analytics',  path: '/jefatura/rotaciones' },
    { label: 'Calificaciones',      icon: 'grade',      path: '/jefatura/calificaciones' },
  ];

  const adminNav = [
    { label: 'Historial',           icon: 'history',    path: '/historial' },
    { label: 'Configuración',       icon: 'settings',   path: '/configuracion' },
  ];

  // Resalta la ruta activa
  const isActive = (path) =>
    location.pathname === path ||
    (path === '/matriz-detallada' && location.pathname.startsWith('/especialidad')) ||
    (path === '/residentes' && location.pathname.startsWith('/residentes') && !location.pathname.startsWith('/coordinacion')) ||
    (path === '/coordinacion/control' && location.pathname === '/coordinacion/registro');

  const renderNavSection = (items, label) => (
    <>
      {label && (
        expanded ? (
          <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2 mt-6 select-none whitespace-nowrap overflow-hidden">
            {label}
          </p>
        ) : (
          <div className="h-px bg-slate-100 dark:bg-slate-800 my-4 mx-4"></div>
        )
      )}
      {items.map((item) => (
        <div key={item.path} className="relative group mb-1">
          <button
            onClick={() => navigate(item.path)}
            className={`
              w-full flex items-center gap-3 rounded-lg transition-all duration-200
              ${expanded ? 'px-3 py-2.5' : 'px-0 py-2.5 justify-center'}
              ${isActive(item.path)
                ? 'bg-primary/10 text-primary font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}
            `}
          >
            <span className="material-symbols-outlined shrink-0" style={{ fontSize: '20px' }}>
              {item.icon}
            </span>
            <span
              className={`text-[12.5px] whitespace-nowrap overflow-hidden transition-all duration-300 ${
                expanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0'
              }`}
            >
              {item.label}
            </span>
            {item.badge && expanded && (
              <span className="ml-auto bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
                {item.badge}
              </span>
            )}
            {item.badge && !expanded && (
              <span className="absolute right-1 top-1 w-2 h-2 rounded-full bg-primary"></span>
            )}
          </button>

          {!expanded && (
            <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center">
              <div style={{ width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderRight: '7px solid #aa0024', flexShrink: 0 }} />
              <div className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg shadow-primary/30 whitespace-nowrap">
                {item.label}
                {item.badge && <span className="ml-2 bg-white text-primary text-[10px] px-1.5 py-0.5 rounded-full">{item.badge}</span>}
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );

  return (
    <aside
      className={`
        relative flex flex-col border-r border-slate-200 dark:border-slate-800
        bg-white dark:bg-slate-900
        transition-all duration-300 ease-in-out
        ${expanded ? 'w-60' : 'w-16'}
        shrink-0 z-30
      `}
    >
      <button
        onClick={toggle}
        className="absolute -right-3 top-6 z-40 flex items-center justify-center
                   w-6 h-6 rounded-full bg-white dark:bg-slate-800
                   border border-slate-200 dark:border-slate-700
                   shadow-md text-slate-500 hover:text-primary
                   transition-all"
        title={expanded ? 'Contraer menú' : 'Expandir menú'}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>
          {expanded ? 'chevron_left' : 'chevron_right'}
        </span>
      </button>

      <div className="flex flex-col p-2 mt-4 flex-1 overflow-y-auto no-scrollbar">
        {renderNavSection(mainNav, 'Menú Principal')}
        {renderNavSection(coordinationNav, 'Coordinación')}
        {renderNavSection(jefaturaNav, 'Jefatura de Servicio')}
        {renderNavSection(adminNav, 'Sistema')}
      </div>

      {/* Estado del sistema — visible solo cuando expandido */}
      <div
        className={`p-2 border-t border-slate-100 dark:border-slate-800 transition-all duration-300 ${
          expanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 overflow-hidden">
          <p className="text-[9px] font-bold text-primary uppercase tracking-wider mb-2 whitespace-nowrap">
            Estado del Sistema
          </p>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0"></div>
            <p className="text-[9px] text-slate-500 whitespace-nowrap">Servidores Operativos</p>
          </div>
          <button className="w-full py-1.5 bg-primary text-white text-[10px] font-bold rounded-lg shadow-sm shadow-primary/20 whitespace-nowrap">
            Soporte Técnico
          </button>
        </div>
      </div>

      {/* Indicador de estado cuando contraído */}
      {!expanded && (
        <div className="p-2 border-t border-slate-100 dark:border-slate-800 flex justify-center pb-4">
          <div
            className="w-2 h-2 rounded-full bg-green-500 animate-pulse"
            title="Servidores Operativos"
          ></div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
