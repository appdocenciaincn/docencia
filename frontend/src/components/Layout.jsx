import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

/**
 * Layout global compartido.
 * Envuelve todas las páginas con el Header y Sidebar homogéneos.
 * Las páginas solo renderizan su contenido principal dentro de {children}.
 */
const Layout = ({ children }) => {
  // Gestión centralizada del tema para toda la app
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleToggleTheme = () => setIsDark(prev => !prev);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 h-screen w-full flex flex-col overflow-hidden transition-colors duration-300">
      {/* Header global - Oculto en impresión */}
      <div className="print:hidden">
        <Header isDark={isDark} onToggleTheme={handleToggleTheme} />
      </div>

      {/* Cuerpo: Sidebar + Contenido */}
      <div className="flex flex-1 overflow-hidden">
        <div className="print:hidden h-full flex">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-hidden flex">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
