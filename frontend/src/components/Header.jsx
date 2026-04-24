import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';

/**
 * Header global compartido por todas las páginas.
 * Contiene: logo, buscador, modo oscuro, notificaciones y perfil.
 */
const Header = ({ isDark, onToggleTheme }) => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 sticky top-0 z-50 transition-colors duration-300 shrink-0">
      
      {/* Logo + Búsqueda */}
      <div className="flex items-center gap-6">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img src={logo} alt="INCN Logo" className="w-9 h-9 object-contain" />
          <h2 className="text-slate-900 dark:text-white text-lg font-black tracking-tight leading-none uppercase">
            Docencia <span className="text-primary">/ OEAIDE</span>
          </h2>
        </div>

        {/* Barra de búsqueda */}
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2 w-64 transition-colors">
          <span className="material-symbols-outlined text-slate-400 text-sm mr-2">search</span>
          <input
            type="text"
            placeholder="Buscar residente o servicio..."
            className="bg-transparent border-none outline-none text-sm w-full text-slate-700 dark:text-slate-200 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Acciones del Header */}
      <div className="flex items-center gap-2">
        {/* Toggle modo oscuro/claro */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          title={isDark ? 'Modo claro' : 'Modo oscuro'}
        >
          <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
        </button>

        {/* Notificaciones */}
        <button className="relative p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          {/* Badge de notificaciones */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
        </button>

        {/* Avatar de perfil */}
        <div className="w-9 h-9 rounded-full border-2 border-primary/30 bg-primary/10 overflow-hidden ml-1">
          <img
            src="https://lh3.googleusercontent.com/a/ACg8ocL_XF_rP_Z_X4_Z_X4_Z_X4_Z_X4_Z_X4_Z_X4_Z_X4_Z=s96-c"
            alt="Perfil"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Logout */}
        <button
          onClick={() => navigate('/login')}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all ml-1"
          title="Cerrar sesión"
        >
          <span className="material-symbols-outlined">logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
