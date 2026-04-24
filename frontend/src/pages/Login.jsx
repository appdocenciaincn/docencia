import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';

/**
 * Componente de la Página de Login - Traducido al Español.
 * Implementa el diseño institucional con soporte para cambio de modo claro/oscuro.
 */
const Login = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = React.useState(() => {
    // Verificar preferencia guardada o del sistema
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  React.useEffect(() => {
    // Aplicar clase al elemento raíz (html)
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

  return (
    <div className="font-display text-on-surface h-screen flex flex-col overflow-hidden transition-colors duration-300 dark:text-white">
      {/* Header Institucional - Optimizado para Modo Oscuro Total */}
      <header className="w-full bg-surface-container-lowest dark:bg-black border-b border-outline-variant/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => navigate('/')}
            >
              <img src={logo} alt="Logotipo INCN" className="w-12 h-12 object-contain" />
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">
                  Docencia <span className="text-primary">/ OEAIDE</span>
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                  Instituto Nacional de Ciencias Neurológicas
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              {/* Botón de Modo (Siempre Visible) */}
              <button 
                onClick={() => setIsDark(!isDark)}
                className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                title={isDark ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
              >
                <span className="material-symbols-outlined">
                  {isDark ? 'light_mode' : 'dark_mode'}
                </span>
              </button>

              <div className="hidden md:flex items-center gap-4">
                <button className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors p-1" title="Ayuda">
                  <span className="material-symbols-outlined">help_outline</span>
                </button>
                <button className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors p-1" title="Idioma">
                  <span className="material-symbols-outlined">language</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal - Optimizado para evitar scroll vertical */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-4 md:py-6 overflow-hidden">
        <div className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Columna Izquierda: Acceso Institucional */}
          <div className="bg-surface-container-lowest dark:bg-black shadow-xl rounded-xl overflow-hidden border border-outline-variant/30 flex flex-col">
            <div className="p-6 md:p-8 flex-grow flex flex-col justify-center">
              <div className="text-center mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-tight">Acceso Institucional</h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                  Ingrese sus credenciales académicas para continuar
                </p>
              </div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="username">
                    Usuario / ID Institucional
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-lg">person</span>
                    </div>
                    <input 
                      className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm" 
                      id="username" 
                      name="username" 
                      placeholder="ej. residente_2024" 
                      type="text" 
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300" htmlFor="password">
                      Contraseña
                    </label>
                    <a className="text-[10px] font-semibold text-primary hover:underline" href="#">
                      ¿Olvidó su contraseña?
                    </a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-lg">lock</span>
                    </div>
                    <input 
                      className="block w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm" 
                      id="password" 
                      name="password" 
                      placeholder="••••••••" 
                      type="password" 
                    />
                    <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600" type="button">
                      <span className="material-symbols-outlined text-lg">visibility</span>
                    </button>
                  </div>
                </div>
                <div className="flex items-center">
                  <input className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded" id="remember-me" name="remember-me" type="checkbox" />
                  <label className="ml-2 block text-xs text-slate-600 dark:text-slate-400" htmlFor="remember-me">
                    Recordar mi sesión
                  </label>
                </div>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-on-primary bg-primary hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all uppercase tracking-wide cursor-pointer" 
                  type="button"
                >
                  Ingresar al Portal
                </button>
              </form>
            </div>
          </div>

          {/* Columna Derecha: Fotografía Institucional */}
          <div className="hidden md:block relative rounded-xl overflow-hidden shadow-2xl group transition-all duration-500 border border-outline-variant/30 h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 flex flex-col justify-end p-8">
              <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Unidad de Docencia e Investigación</p>
              <h3 className="text-xl font-headline font-black text-white">Sede Central INCN</h3>
              <p className="text-white/80 text-xs mt-1 font-medium">Patrimonio vivo de las Neurociencias en el Perú</p>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm4WnAMZGRKGf70dJy1m4k_s5UP9O-QcOmRcyr3rCNzNl1u2SskA5kafV52FKWcIjVZR6hfB1sd90zIkedPdPOX8I49pcu7xw0pbkma9GBuaMCaj7U_RpeKDi1fjwQdzR9MaxHGfuqj64YCT0ZuQ0TMq_uX6IvsavdNmwPxq4Mrz1HjdwIvGKEqNyt3UHSBUKF-uy8N-APG-eaAfMhkH1mShIheDxo4QJ6g6YOAZG9lC_W8tibZswpFNloNn6mvHd6slaS2KS-XAaR" 
              alt="Fachada INCN" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-110 contrast-105" 
            />
          </div>
        </div>
      </main>

      {/* Footer - Compacto */}
      <footer className="w-full py-4 px-4 border-t border-outline-variant/30 bg-surface-container-lowest dark:bg-black transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-slate-500 text-[10px] md:text-sm">© 2024 INCN - Unidad de Docencia e Investigación</p>
            <p className="text-slate-400 text-[9px] md:text-xs mt-1">Jr. Ancash 1271, Barrios Altos, Lima - Perú</p>
          </div>
          <div className="flex gap-4 md:gap-8">
            <a className="text-slate-400 hover:text-primary transition-colors text-[10px] md:text-sm font-medium" href="#">Términos</a>
            <a className="text-slate-400 hover:text-primary transition-colors text-[10px] md:text-sm font-medium" href="#">Privacidad</a>
            <a className="text-slate-400 hover:text-primary transition-colors text-[10px] md:text-sm font-medium" href="#">Contacto</a>
          </div>
          <div className="flex gap-2">
            <div className="size-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-sm">social_leaderboard</span>
            </div>
            <div className="size-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-sm">share</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Fondo sólido + Patrón de puntos fijo detrás de todo el contenido */}
      <div className="fixed inset-0 -z-50 bg-background dark:bg-black transition-colors duration-300"></div>
      <div 
        className="fixed inset-0 -z-40"
        style={{
          backgroundImage: `radial-gradient(circle, ${isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.25)'} 1.5px, transparent 1.5px)`,
          backgroundSize: '28px 28px'
        }}
      ></div>
    </div>
  );
};

export default Login;
