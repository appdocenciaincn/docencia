import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/logo.svg';

/**
 * Componente Home: Landing Page Principal del INCN Docencia.
 * Refactorizado para incluir secciones de SIGEC, Conversatorios y Biblioteca.
 */
const Home = () => {
  const [mainTab, setMainTab] = useState('inicio'); // Tabs: inicio, nosotros, oeaide, etc.
  const [activeSubTab, setActiveSubTab] = useState('inicio'); // Para la sección de Inicio (SIGEC, etc.)
  const [showConvenios, setShowConvenios] = useState(false);
  const [academicaSubTab, setAcademicaSubTab] = useState('conversatorios');
  const [programasSubTab, setProgramasSubTab] = useState('accesos');
  const [showReqModal, setShowReqModal] = useState(false);

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 glass-header editorial-shadow">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 w-full max-w-[1440px] mx-auto">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="INCN Logo" className="w-10 h-10 object-contain" />
            <div className="flex flex-col">
              <h2 className="text-slate-900 text-xl font-black tracking-tight leading-none uppercase">
                Docencia
              </h2>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter leading-none mt-1">
                Instituto Nacional de Ciencias Neurológicas
              </span>
            </div>
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            <button
              onClick={() => setMainTab('inicio')}
              className={`flex items-center gap-2 transition-all cursor-pointer font-inter text-sm tracking-wide ${mainTab === 'inicio' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary hover:text-primary hover:translate-y-[-1px]'}`}
            >
              <span className="material-symbols-outlined text-sm">home</span>
              Inicio
            </button>
            <button
              onClick={() => setMainTab('nosotros')}
              className={`flex items-center gap-2 transition-all cursor-pointer font-inter text-sm tracking-wide ${mainTab === 'nosotros' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary hover:text-primary hover:translate-y-[-1px]'}`}
            >
              <span className="material-symbols-outlined text-sm">info</span>
              Nosotros
            </button>
            <button
              onClick={() => setMainTab('programas')}
              className={`flex items-center gap-2 transition-all cursor-pointer font-inter text-sm tracking-wide ${mainTab === 'programas' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary hover:text-primary hover:translate-y-[-1px]'}`}
            >
              <span className="material-symbols-outlined text-sm">school</span>
              Programas
            </button>
            <button
              onClick={() => setMainTab('investigacion')}
              className={`flex items-center gap-2 transition-all cursor-pointer font-inter text-sm tracking-wide ${mainTab === 'investigacion' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary hover:text-primary hover:translate-y-[-1px]'}`}
            >
              <span className="material-symbols-outlined text-sm">science</span>
              Investigación
            </button>
            <button
              onClick={() => setMainTab('academica')}
              className={`flex items-center gap-2 transition-all cursor-pointer font-inter text-sm tracking-wide ${mainTab === 'academica' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary hover:text-primary hover:translate-y-[-1px]'}`}
            >
              <span className="material-symbols-outlined text-sm">history_edu</span>
              Académica
            </button>
            <button
              onClick={() => setMainTab('biblioteca')}
              className={`flex items-center gap-2 transition-all cursor-pointer font-inter text-sm tracking-wide ${mainTab === 'biblioteca' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-secondary hover:text-primary hover:translate-y-[-1px]'}`}
            >
              <span className="material-symbols-outlined text-sm">library_books</span>
              Biblioteca
            </button>

            <Link 
              to="/login"
              className="ml-4 flex items-center gap-2 py-2 px-4 rounded-full bg-primary/5 hover:bg-primary/10 text-primary transition-all duration-300 scale-95 hover:scale-100 cursor-pointer border border-primary/20 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm font-bold">account_circle</span>
              <span className="text-sm font-bold uppercase tracking-wide">Login</span>
            </Link>
          </div>
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      <main className="pt-20">
        {/* Content Area for Inicio */}
        {mainTab === 'inicio' && (
          <>
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img
                  alt="INCN Residents"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjlxqAADIDlnPzTG573pPNeS4yOFNxm12_d0NPBPkxidcJDumBTPjbHV7Ds4Pgk-nSt3-HYEUqPWhx1svrXWyhwfCZBpyGwpgPCqexspbxEVTx_KqB4MU2laoqSK_gVoNiBbCqu-Hw93woABsxAgFmzIc-4GoD4BMAiTAvr--bLXgVZ5w7C8EfyfXEflVSq5J_wcDNPF40hcOuCYrStAybtdD8gm3I8UeOrF-pEE4H6FPaXhl-BhD2BHaCFLSo1ZgHKUmuVLba2ZKd"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40"></div>
              </div>
              <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="max-w-3xl">
                  <h1 className="text-on-primary font-headline text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                    Departamento de Docencia y Formación Especializada - INCN
                  </h1>
                  <p className="text-on-primary-container text-xl mb-10 opacity-90 max-w-2xl leading-relaxed">
                    Liderando la excelencia académica en neurología y neurociencias en el Perú a través de la formación de especialistas de clase mundial.
                  </p>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-3 bg-tertiary text-white px-8 py-4 rounded-lg font-bold text-lg editorial-shadow hover:brightness-110 transition-all"
                  >
                    Acceso SIGEC
                    <span className="material-symbols-outlined">login</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Tabs Navigation (Sub-tabs for Inicio) */}
            <section className="bg-surface-container-low sticky top-[72px] z-40 border-b border-outline-variant/15">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="flex overflow-x-auto no-scrollbar gap-12 py-4">
                  <button
                    onClick={() => setActiveSubTab('inicio')}
                    className={`whitespace-nowrap pb-2 text-sm uppercase tracking-widest font-bold transition-all ${activeSubTab === 'inicio' ? 'active-tab' : 'text-secondary hover:text-primary font-medium'}`}
                  >
                    Inicio (SIGEC)
                  </button>
                  <button
                    onClick={() => setActiveSubTab('conversatorios')}
                    className={`whitespace-nowrap pb-2 text-sm uppercase tracking-widest font-bold transition-all ${activeSubTab === 'conversatorios' ? 'active-tab' : 'text-secondary hover:text-primary font-medium'}`}
                  >
                    Conversatorios Clínicos
                  </button>
                </div>
              </div>
            </section>

            <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
              {activeSubTab === 'inicio' && (
                <div className="space-y-16 animate-in fade-in duration-500">
                  {/* ... (Existing grid content) */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Featured SIGEC Card */}
                    <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl editorial-shadow relative group">
                      <div className="flex justify-between items-start mb-6">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <span className="material-symbols-outlined text-primary text-3xl">hub</span>
                        </div>
                        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
                          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                          Firebase Secured
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-primary mb-4">Plataforma SIGEC</h3>
                      <p className="text-secondary mb-8 leading-relaxed">Sistema de Gestión de Educación Continua. Acceda a sus rotaciones, evaluaciones y certificados oficiales.</p>
                      <Link to="/login" className="block text-center w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-container transition-colors">
                        Entrar al Portal
                      </Link>
                    </div>
                    {/* Quick Access Bento */}
                    <div className="bg-surface-container p-6 rounded-xl hover:bg-white transition-all cursor-pointer">
                      <span className="material-symbols-outlined text-secondary mb-4">school</span>
                      <h4 className="font-bold text-on-surface">Cursos</h4>
                      <p className="text-sm text-secondary mt-2">Catálogo de especializaciones vigentes 2024.</p>
                    </div>
                    <div className="bg-surface-container p-6 rounded-xl hover:bg-white transition-all cursor-pointer">
                      <span className="material-symbols-outlined text-secondary mb-4">gavel</span>
                      <h4 className="font-bold text-on-surface">Reglamento</h4>
                      <p className="text-sm text-secondary mt-2">Normativas de formación y ética profesional.</p>
                    </div>
                    {/* New Card for External Availability */}
                    <Link to="/disponibilidad-externa" className="bg-surface-container p-6 rounded-xl hover:bg-white transition-all cursor-pointer border-2 border-transparent hover:border-primary/20">
                      <span className="material-symbols-outlined text-primary mb-4">calendar_month</span>
                      <h4 className="font-bold text-on-surface">Residentes Externos</h4>
                      <p className="text-sm text-secondary mt-2">Consulta la disponibilidad de campos clínicos para rotaciones externas.</p>
                    </Link>
                    <div className="bg-surface-container p-6 rounded-xl hover:bg-white transition-all cursor-pointer">
                      <span className="material-symbols-outlined text-secondary mb-4">clinical_notes</span>
                      <h4 className="font-bold text-on-surface">Pregrado</h4>
                      <p className="text-sm text-secondary mt-2">Información para internos y practicantes.</p>
                    </div>
                  </div>

                  {/* Accordion Section */}
                  <div className="bg-surface-container-low p-8 rounded-xl">
                    <h2 className="text-3xl font-bold text-on-surface mb-8">Programación según Campo Clínico</h2>
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-6 flex justify-between items-center cursor-pointer hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-4">
                          <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded text-xs font-bold uppercase">Neurocirugía</span>
                          <span className="font-bold">Cronograma de Rotaciones Trimestre III</span>
                        </div>
                        <span className="material-symbols-outlined text-secondary">expand_more</span>
                      </div>
                      <div className="bg-white rounded-lg p-6 flex justify-between items-center cursor-pointer hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-4">
                          <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded text-xs font-bold uppercase">Neuropediatría</span>
                          <span className="font-bold">Asignación de Residentes - Agosto</span>
                        </div>
                        <span className="material-symbols-outlined text-secondary">expand_more</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSubTab === 'conversatorios' && (
                <div className="space-y-16 animate-in fade-in duration-500">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                      <h2 className="text-4xl font-headline font-bold text-primary mb-12">Conversatorios Clínicos 2024</h2>
                      <div className="relative pl-10 timeline-line space-y-12">
                        <div className="relative">
                          <div className="absolute -left-[35px] top-0 w-6 h-6 bg-primary rounded-full border-4 border-surface"></div>
                          <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                              <div>
                                <span className="text-primary font-bold text-sm tracking-widest uppercase">15 Septiembre, 2024</span>
                                <h3 className="text-2xl font-bold mt-1">Avances en Neuro-oncología Molecular</h3>
                              </div>
                              <div className="flex gap-2">
                                <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                                  <span className="material-symbols-outlined text-sm">how_to_reg</span> Asistencia
                                </button>
                                <button className="bg-secondary text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                                  <span className="material-symbols-outlined text-sm">rate_review</span> Evaluar
                                </button>
                              </div>
                            </div>
                            <p className="text-secondary">Ponente: Dr. Ricardo Valdivia - Servicio de Neurocirugía</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Sidebar for History */}
                    <div className="space-y-8">
                      <div className="bg-surface-container p-8 rounded-xl">
                        <h4 className="font-bold text-xl mb-6">Histórico y Normas</h4>
                        <div className="space-y-4">
                          <details className="group">
                            <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-secondary group-open:text-primary">
                              Archivo 2023 <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                            </summary>
                            <ul className="mt-4 space-y-2 text-sm pl-4">
                              <li className="hover:text-primary cursor-pointer">Ver Sesiones Ene-Jun</li>
                              <li className="hover:text-primary cursor-pointer">Ver Sesiones Jul-Dic</li>
                            </ul>
                          </details>
                          <div className="h-px bg-outline-variant/30"></div>
                          <details className="group">
                            <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-secondary group-open:text-primary">
                              Archivo 2022 <span className="material-symbols-outlined">expand_more</span>
                            </summary>
                          </details>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {/* Content Area for Nosotros */}
        {mainTab === 'nosotros' && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Sección Hero de "Nosotros" - Compactación agresiva de espacios */}
            <section className="relative pt-12 pb-8 overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img
                  className="w-full h-full object-cover grayscale opacity-20"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNwWYK0pvViEVcn1COzC2DCmD1atFyvoCkPW4LE2qqR0mVJGQxCAI59lx_HnK5wZQ1XWKyz_VBAkVGVq_3U7ESqSHrTjc_PdBFvSEWFMfv9PwY4tMm2slnFpljgj2Qv6JI__mmvH-5toB3hm7ohWZ8cU71yWm_TWoF9F_Fgt00kpwWRuR6ahDvJ5Uja6PODTowYS5C4en7x-zQ1MSDW9FLdGlj74MDt0zYVJBTUFYfiL28Lyl1fjm8ply-SUzH2N51u7DCp0MUW0Mr"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
              </div>
              <div className="container mx-auto px-8 md:px-12 relative z-10">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="max-w-2xl"
                >
                  <span className="text-secondary font-bold tracking-[0.1em] uppercase text-[10px] mb-1 block">Institucional</span>
                  <h1 className="text-5xl md:text-6xl font-extrabold text-primary tracking-tight mb-2">Nosotros</h1>
                  <p className="text-md md:text-lg text-on-surface-variant leading-relaxed font-light">Liderando la formación neurológica y la investigación especializada en el Perú con más de un siglo de excelencia académica.</p>
                </motion.div>
              </div>
            </section>

            {/* Sección Misión y Visión - Espaciado más compacto */}
            <section className="py-8 bg-surface-container-low">
              <div className="container mx-auto px-8 md:px-12">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/10 border-l-4 border-primary hover:shadow-lg transition-all duration-300"
                  >
                    <div className="mb-3">
                      <span className="material-symbols-outlined text-primary text-3xl">clinical_notes</span>
                    </div>
                    <h2 className="text-xl font-bold text-on-surface mb-3 tracking-tight">Misión</h2>
                    <p className="text-on-surface-variant leading-relaxed text-sm">
                      Formar especialistas e investigadores de alta calidad en ciencias neurológicas, mediante procesos de enseñanza-aprendizaje integrales que promuevan la excelencia médica, la ética profesional y el compromiso social con la salud pública nacional.
                    </p>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/10 border-l-4 border-secondary hover:shadow-lg transition-all duration-300"
                  >
                    <div className="mb-3">
                      <span className="material-symbols-outlined text-secondary text-3xl">visibility</span>
                    </div>
                    <h2 className="text-xl font-bold text-on-surface mb-3 tracking-tight">Visión</h2>
                    <p className="text-on-surface-variant leading-relaxed text-sm">
                      Consolidarnos como el centro de formación neurológica referente en Latinoamérica, reconocido por su innovación pedagógica, producción científica de alto impacto y la formación de líderes en neurociencias.
                    </p>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Sección OEAIDE - Compactación y animaciones escalonadas */}
            <section className="py-10">
              <div className="container mx-auto px-8 md:px-12">
                <div className="flex flex-col lg:flex-row gap-12 items-start">
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:w-1/3"
                  >
                    <div className="sticky top-32">
                      <h3 className="text-secondary font-bold tracking-widest uppercase text-xs mb-3">Estructura Estratégica</h3>
                      <h2 className="text-4xl font-extrabold text-primary tracking-tighter mb-6 leading-tight">OEAIDE</h2>
                      <p className="text-on-surface-variant mb-6 text-sm">La Oficina Ejecutiva de Apoyo a la Investigación y Docencia Especializada es el pilar de desarrollo académico del INCN.</p>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg border border-outline-variant/10">
                          <span className="material-symbols-outlined text-primary text-xl">verified</span>
                          <span className="font-bold text-xs">Acreditación Universitaria</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg border border-outline-variant/10">
                          <span className="material-symbols-outlined text-primary text-xl">science</span>
                          <span className="font-bold text-xs">Gestión de la Investigación</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { title: "Docencia", desc: "Coordinamos los programas de Residentado Médico, pasantías nacionales e internacionales y la formación de pregrado.", color: "#AA0024" },
                      { title: "Investigación", desc: "Fomentamos la generación de conocimiento científico a través de unidades de investigación especializadas y biobancos.", color: "#AA0024" },
                      { title: "Capacitación", desc: "Desarrollamos programas de educación médica continua para el personal asistencial y administrativo del sector.", color: "#AA0024" },
                      { title: "Biblioteca Especializada", desc: "Gestionamos un vasto acervo de recursos documentales y acceso a bases de datos biomédicas de prestigio.", color: "#AA0024" }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="p-6 bg-surface-container rounded-xl border border-outline-variant/10 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <h4 className="font-bold text-lg mb-3" style={{ color: item.color }}>{item.title}</h4>
                        <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Organigrama Estructural - Racionalización de espacios */}
            <section className="py-10 bg-surface-container-low">
              <div className="container mx-auto px-8 md:px-12 text-center">
                <h2 className="text-3xl font-extrabold text-on-surface mb-10 tracking-tight">Organigrama Estructural</h2>
                <div className="max-w-5xl mx-auto flex flex-col items-center overflow-x-auto pb-6">
                  <div className="min-w-[800px] flex flex-col items-center">
                    <div className="w-64 bg-primary text-white p-5 rounded-xl font-bold shadow-md mb-10 relative">
                      Dirección General
                      <div className="absolute -bottom-10 left-1/2 w-0.5 h-10 bg-outline-variant"></div>
                    </div>
                    <div className="w-80 bg-secondary text-white p-5 rounded-xl font-bold shadow-md mb-10 relative">
                      OEAIDE
                      <div className="absolute -bottom-10 left-1/2 w-0.5 h-10 bg-outline-variant"></div>
                      <div className="absolute bottom-0 left-1/2 w-[600px] h-0.5 bg-outline-variant -translate-x-1/2 translate-y-10"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-12 w-full pt-10">
                      {["Unidad de Docencia", "Unidad de Investigación", "Unidad de Gestión de la Calidad Académica"].map((unit, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                          <div className="w-full bg-surface-container-lowest p-5 rounded-xl font-semibold border border-outline-variant/30 text-secondary shadow-sm hover:border-secondary/30 transition-colors">
                            {unit}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Base Legal - Compactación de ítems */}
            <section className="py-10 mb-4">
              <div className="container mx-auto px-8 md:px-12">
                <div className="max-w-4xl">
                  <h2 className="text-3xl font-extrabold text-on-surface mb-8 tracking-tight">Base Legal</h2>
                  <div className="space-y-3">
                    {[
                      { title: "Ley General de Salud N° 26842", desc: "Norma fundamental que rige los servicios y formación en salud." },
                      { title: "ROF del INCN", desc: "Reglamento de Organización y Funciones actualizado." },
                      { title: "Ley Marco del Residentado Médico N° 30453", desc: "Marco jurídico para el desarrollo de la especialización médica." }
                    ].map((item, idx) => (
                      <motion.div 
                        key={idx}
                        whileHover={{ x: 10 }}
                        className="group flex items-center justify-between p-5 bg-surface-container-low hover:bg-surface-container rounded-xl transition-all cursor-pointer border border-transparent hover:border-outline-variant/20"
                      >
                        <div className="flex items-center gap-5">
                          <span className="material-symbols-outlined text-primary text-2xl">picture_as_pdf</span>
                          <div>
                            <h5 className="font-bold text-on-surface text-sm">{item.title}</h5>
                            <p className="text-xs text-on-surface-variant">{item.desc}</p>
                          </div>
                        </div>
                        <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-all text-primary">download</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
        {/* Content Area for Biblioteca */}
        {mainTab === 'biblioteca' && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Hero Section */}
            <header className="relative w-full h-[460px] flex items-center overflow-hidden bg-surface-container-low">
              <div className="absolute inset-0 z-0">
                <img
                  className="w-full h-full object-cover opacity-20 scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuASUCznVbOqelA8nQv-szA5sodvw3WR98O7aOju-I6Kk12-frt4-70gI6Aor-tfHfMziYmvWwWNbLVoqRTXEcjkzy1qgvTOqn06JedpO6SM4iWGLktsIypYdDxe6M3lcnZTLaYuJAsIzJ59o27FSo4etZ_8AuQIu05hF39sMsyKKU8PPSdVg8tLokWtJuY-kQkLWrO_MO0FCieBbQDo6w0ouFb_Ql3k-tPRsTEDWebeJwwDwTaXuDbOeYqEBBlUG-zOAd5AdiNh0KEW"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"></div>
              </div>
              <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 w-full">
                <div className="max-w-3xl">
                  <span className="inline-block bg-primary text-white px-3 py-1 rounded-sm text-[10px] font-bold tracking-widest uppercase mb-4">Recursos Científicos</span>
                  <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-primary tracking-tight leading-[1.1] mb-6">
                    Biblioteca Especializada en Neurociencias
                  </h1>
                  <p className="text-lg text-secondary leading-relaxed max-w-2xl font-light">
                    Facilitamos el acceso, gestión y difusión de la información científica de alto impacto para fortalecer el desarrollo de la investigación, docencia y atención especializada en salud neurológica.
                  </p>
                </div>
              </div>
            </header>

            {/* Search Anchor Section */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 -mt-12 relative z-20">
              <div className="bg-surface-container-lowest p-6 rounded-xl editorial-shadow grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                <div className="md:col-span-3 relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-on-surface" placeholder="Buscar en el catálogo OPAC o bases de datos..." type="text" />
                </div>
                <button className="w-full bg-tertiary text-white font-bold py-4 rounded-lg hover:shadow-lg transition-all">
                  Consultar Catálogo
                </button>
              </div>
            </section>

            {/* Bento Grid: Scientific Databases */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-24">
              <div className="mb-12">
                <h2 className="text-3xl font-headline font-bold text-on-background tracking-tight">Bases de Datos Científicas</h2>
                <div className="w-16 h-1 bg-primary mt-4"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {/* OPAC */}
                <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl editorial-shadow border-l-4 border-primary group cursor-pointer transition-all hover:bg-surface-container-low">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <span className="material-symbols-outlined text-primary text-3xl">menu_book</span>
                    </div>
                    <span className="text-[10px] font-bold text-outline uppercase tracking-widest">Catálogo en línea</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">OPAC - INCN</h3>
                  <p className="text-secondary text-sm leading-relaxed mb-6">Acceda a nuestra colección física y digital de libros, tesis y revistas especializadas en neurología y neurocirugía.</p>
                  <div className="flex items-center text-primary font-bold text-xs uppercase tracking-wider group-hover:gap-2 transition-all">
                    Explorar Colección <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                  </div>
                </div>
                {/* BVS */}
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow group cursor-pointer transition-all hover:bg-surface-container-low">
                  <div className="mb-6">
                    <span className="material-symbols-outlined text-secondary text-3xl">public</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Portal BVS</h3>
                  <p className="text-secondary text-xs leading-relaxed">Red de fuentes de información en salud para América Latina y el Caribe.</p>
                </div>
                {/* Cochrane */}
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow group cursor-pointer transition-all hover:bg-surface-container-low">
                  <div className="mb-6">
                    <span className="material-symbols-outlined text-secondary text-3xl">biotech</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Cochrane Library</h3>
                  <p className="text-secondary text-xs leading-relaxed">Revisiones sistemáticas de alta calidad para la toma de decisiones clínicas.</p>
                </div>
                {/* Hinari */}
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow group cursor-pointer transition-all hover:bg-surface-container-low">
                  <div className="mb-6">
                    <span className="material-symbols-outlined text-secondary text-3xl">health_and_safety</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Hinari (WHO)</h3>
                  <p className="text-secondary text-xs leading-relaxed">Acceso a las principales revistas biomédicas y de salud mundial.</p>
                </div>
                {/* Annual Reviews */}
                <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl editorial-shadow flex flex-col md:flex-row gap-8 items-center border-t-4 border-tertiary hover:bg-surface-container-low transition-all">
                  <img
                    className="w-32 h-32 object-cover rounded-full shadow-md"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh4rOqjUIzbRlV2PHmr2cfMu7Lbhq7mhb9wJ7X5ct5mqBPwFEVIFGj9rC77Ao6NrM9etGjarlih6MBJg_2GNTZq-xC2IiCH4iZ2VEoDXtZ2Lr1CbQq0GPPEgfCW_wRFGm9B0b0x2-2yBDgnCuuOXH8M4b2uPocbILuB6uM4k_Wyym4J0naQsJVmbXMVcG_Ucf-DNnsSBvInV7Vv0yJjvYN1y8tRJZqd-1SWbt2C61PwynW9bR3T-4ZHLP12K_GjEnOZNPOuvWuDvZG"
                  />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Annual Reviews</h3>
                    <p className="text-secondary text-sm leading-relaxed mb-4">Revisiones críticas de los avances más significativos en ciencias biomédicas y neurociencias.</p>
                    <button className="text-tertiary font-bold text-xs uppercase tracking-widest flex items-center">
                      Acceso Institucional <span className="material-symbols-outlined text-sm ml-1">lock_open</span>
                    </button>
                  </div>
                </div>
                {/* Scielo */}
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow group cursor-pointer transition-all hover:bg-surface-container-low">
                  <div className="mb-6">
                    <span className="material-symbols-outlined text-secondary text-3xl">article</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">SciELO</h3>
                  <p className="text-secondary text-xs leading-relaxed">Biblioteca científica electrónica en línea de libre acceso.</p>
                </div>
              </div>
            </section>

            {/* Services & Procedures Section */}
            <section className="bg-surface-container-low py-24">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div>
                    <h2 className="text-3xl font-headline font-bold text-on-background tracking-tight">Servicios y Trámites Online</h2>
                    <p className="text-secondary mt-2">Digitalización de procesos para el investigador y estudiante.</p>
                  </div>
                  <div className="hidden md:block w-32 h-px bg-outline-variant mb-4"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Form 1 */}
                  <div className="bg-surface-container-lowest p-8 rounded-xl transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-lg flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined">person_add</span>
                    </div>
                    <h4 className="font-bold text-lg mb-2">Registro de Usuario</h4>
                    <p className="text-secondary text-sm mb-6">Formulario Web 1: Solicite su carnet de biblioteca y acceso a servicios remotos.</p>
                    <a className="inline-flex items-center px-4 py-2 bg-surface-container-high rounded-lg text-xs font-bold text-secondary uppercase tracking-wider hover:bg-secondary hover:text-white transition-colors" href="#">
                      Completar Registro
                    </a>
                  </div>
                  {/* Form 2 */}
                  <div className="bg-surface-container-lowest p-8 rounded-xl transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-lg flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined">query_stats</span>
                    </div>
                    <h4 className="font-bold text-lg mb-2">Solicitud de Información</h4>
                    <p className="text-secondary text-sm mb-6">Formulario Web 2: Búsquedas bibliográficas especializadas por expertos.</p>
                    <a className="inline-flex items-center px-4 py-2 bg-surface-container-high rounded-lg text-xs font-bold text-secondary uppercase tracking-wider hover:bg-secondary hover:text-white transition-colors" href="#">
                      Solicitar Datos
                    </a>
                  </div>
                  {/* Alerts */}
                  <div className="bg-surface-container-lowest p-8 rounded-xl transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-lg flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined">notifications_active</span>
                    </div>
                    <h4 className="font-bold text-lg mb-2">Alertas Bibliográficas</h4>
                    <p className="text-secondary text-sm mb-6">Reciba en su correo electrónico las últimas publicaciones de su especialidad.</p>
                    <a className="inline-flex items-center px-4 py-2 bg-surface-container-high rounded-lg text-xs font-bold text-secondary uppercase tracking-wider hover:bg-secondary hover:text-white transition-colors" href="#">
                      Suscribirse
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Normativity Section */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-24">
              <div className="flex flex-col md:flex-row gap-16">
                <div className="md:w-1/3">
                  <h2 className="text-3xl font-headline font-bold text-on-background tracking-tight mb-6">Normatividad y Gestión</h2>
                  <p className="text-secondary leading-relaxed mb-8">
                    Documentos oficiales que rigen el funcionamiento y la visión digital de la Unidad de Docencia y la Biblioteca Institucional.
                  </p>
                  <div className="p-6 bg-primary/5 rounded-xl border-l-2 border-primary">
                    <p className="text-sm font-medium italic text-primary">"Garantizando la transparencia y el orden administrativo en la producción científica."</p>
                  </div>
                </div>
                <div className="md:w-2/3 grid grid-cols-1 gap-4">
                  <a className="flex items-center justify-between p-6 bg-surface-container-lowest rounded-lg group transition-all hover:bg-white hover:shadow-md" href="#">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>picture_as_pdf</span>
                      <span className="font-medium text-on-surface">Manual de Procesos (MAPRO) - Biblioteca</span>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">download</span>
                  </a>
                  <a className="flex items-center justify-between p-6 bg-surface-container-lowest rounded-lg group transition-all hover:bg-white hover:shadow-md" href="#">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>picture_as_pdf</span>
                      <span className="font-medium text-on-surface">Plan Estratégico de Agenda Digital 2024</span>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">download</span>
                  </a>
                  <a className="flex items-center justify-between p-6 bg-surface-container-lowest rounded-lg group transition-all hover:bg-white hover:shadow-md" href="#">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>picture_as_pdf</span>
                      <span className="font-medium text-on-surface">Reglamento de Uso de Sala y Préstamos</span>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">download</span>
                  </a>
                  <a className="flex items-center justify-between p-6 bg-surface-container-lowest rounded-lg group transition-all hover:bg-white hover:shadow-md" href="#">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>picture_as_pdf</span>
                      <span className="font-medium text-on-surface">Directiva de Repositorio Institucional</span>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">download</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Partner Banners */}
            <section className="bg-surface-container-highest/30 py-12">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                  <img className="h-10 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0gmFJweolUyjUSj7volqtRup9KhI6tWdMTM6UOjFb9Bnw1nFkf3diGA9pC-hX9qQWwE4Ere_ldtjUBPQgUmYwkNeY19hPOCm4E9BcNUKGYZLG296t5BDLS6zuPwT9TWH_8q6ucllI-fauTq2N-SZhdZEMyxJVell28APZ1ETxij_1hJiSbhyBAwK1Cslf5T9H4gQK-r5VYALcdXaDVxGgwMlmP3sYlTiDDyquAGCAodFJBzNoQlXnYdCRYnPGQddXzUv9HGDe0S8w" />
                  <img className="h-12 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrjUllWAHXSaY7_ze3tuZlxR1yQZHe8m1I4VYHvdA8pSzfogt3pt6fokMnsbdVKKev5yiWSQVLHDgAfzOdzT-HaZlfJYOse4LjEq8nttiFq3WHg7tUbO-a8mxDgmhqOg6UNMw81jildUFmVK7sPuUFCvCA8tM_EDLcppHGTN3UMgZlHc0k379Raw_55ikczBLtmG4bJi_-Ok1NIvJi1TSHDotA8hxOOTA9N-sDFgs7_p9M8BGP2ILdx2kwTq7buA1sBDhVj05-B0Zp" />
                  <img className="h-14 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-ODF8SBHOWVXm7kIPeoTiwTkMBqmPlif5qX-GeJ67hX5dQ7s9Se9XBS63SkJDSRl3YnewVUy_DMSmCRt2bVNsM8XuuAD79ubfLlwfXZ0evIEYgV4eRUo2eqjEvdfKt8bk_nDkunjKDwGzn3XFgoqUmR9XdiQk5fhauiPAClNwqNkbN41aLGfGrFIiBATbGwWObRQ2lRA5IAJxPkYoJ0bFsNmG8NFN_43ZgLdzf5lt4z9OQUXZHPeObtB31pAJxW7QE1BRDEHGJyYA" />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Content Area for Programas */}
        {mainTab === 'programas' && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Hero Section */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-8 mb-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                <div className="lg:col-span-8">
                  <p className="text-secondary font-bold tracking-[0.05em] uppercase text-sm mb-4">Unidad de Docencia</p>
                  <h1 className="text-5xl md:text-6xl leading-[1.1] font-headline font-extrabold text-primary tracking-tight">Programas Académicos y<br />Campos Clínicos</h1>
                </div>
                <div className="lg:col-span-4 pb-4">
                  <p className="text-on-surface-variant text-lg leading-relaxed">
                    Gestión integral de la formación especializada, pregrado e internados en el principal instituto de neurociencias del país.
                  </p>
                </div>
              </div>
            </section>

            {/* Sub-Tabs Navigation for Programas */}
            <section className="bg-surface-container-lowest border-y border-outline-variant/15 sticky top-20 z-40 mb-12">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-wrap">
                <button
                  onClick={() => setProgramasSubTab('accesos')}
                  className={`px-6 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${programasSubTab === 'accesos' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">grid_view</span>
                  Accesos Directos
                </button>
                <button
                  onClick={() => setProgramasSubTab('convenios')}
                  className={`px-6 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${programasSubTab === 'convenios' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">handshake</span>
                  Convenios
                </button>
                <button
                  onClick={() => setProgramasSubTab('pregrado')}
                  className={`px-6 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${programasSubTab === 'pregrado' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">history_edu</span>
                  Pregrado
                </button>
                <button
                  onClick={() => setProgramasSubTab('segunda')}
                  className={`px-6 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${programasSubTab === 'segunda' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">workspace_premium</span>
                  Segunda Especialidad
                </button>
                <button
                  onClick={() => setProgramasSubTab('disponibilidad')}
                  className={`px-6 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${programasSubTab === 'disponibilidad' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">event_available</span>
                  Disponibilidad
                </button>
              </div>
            </section>

            {/* Programas Sub-item Content Area */}
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-24 min-h-[400px]">
              {/* Tab: Accesos Directos */}
              {programasSubTab === 'accesos' && (
                <div className="animate-in fade-in slide-in-from-left-5 duration-500">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8">
                      <h2 className="text-3xl font-headline font-bold tracking-tight mb-8 text-primary">Accesos Directos</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/15 group hover:bg-primary transition-all duration-300 cursor-pointer">
                          <span className="material-symbols-outlined text-primary group-hover:text-white text-4xl mb-4 transition-colors">menu_book</span>
                          <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">Reglamento de Docencia</h3>
                          <p className="text-secondary text-sm group-hover:text-white/80 transition-colors">Normativa vigente para residentes y personal en formación académica.</p>
                        </div>
                        <div 
                          onClick={() => setProgramasSubTab('convenios')}
                          className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/15 group hover:bg-primary transition-all duration-300 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-primary group-hover:text-white text-4xl mb-4 transition-colors">handshake</span>
                          <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">Convenios Interinstitucionales</h3>
                          <p className="text-secondary text-sm group-hover:text-white/80 transition-colors">Red de cooperación nacional e internacional.</p>
                        </div>
                        <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/15 group hover:bg-primary transition-all duration-300 cursor-pointer">
                          <span className="material-symbols-outlined text-primary group-hover:text-white text-4xl mb-4 transition-colors">groups</span>
                          <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">Comité de Pregrado</h3>
                          <p className="text-secondary text-sm group-hover:text-white/80 transition-colors">Gestión de internados y prácticas pre-profesionales.</p>
                        </div>
                        <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/15 group hover:bg-primary transition-all duration-300 cursor-pointer">
                          <span className="material-symbols-outlined text-primary group-hover:text-white text-4xl mb-4 transition-colors">school</span>
                          <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">Comité de Residentado</h3>
                          <p className="text-secondary text-sm group-hover:text-white/80 transition-colors">Soporte académico para segunda especialidad.</p>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-4 lg:pt-20">
                      <div className="p-8 bg-surface-container-high rounded-xl border-l-4 border-tertiary shadow-md">
                        <p className="text-xs font-bold text-tertiary-container uppercase tracking-widest mb-4">Aviso Académico</p>
                        <p className="text-on-surface-variant leading-relaxed">
                          Las vacantes para el periodo 2024-II se encuentran disponibles para consulta en el sistema SIGEC.
                        </p>
                        <button className="mt-6 w-full py-3 bg-secondary text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors uppercase tracking-widest">
                          Ir a SIGEC
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Convenios */}
              {programasSubTab === 'convenios' && (
                <div className="animate-in fade-in slide-in-from-right-5 duration-500">
                  <div className="mb-12">
                    <h2 className="text-4xl font-headline font-black text-primary tracking-tighter">Convenios Interinstitucionales</h2>
                    <p className="text-on-surface-variant text-lg mt-4 max-w-2xl leading-relaxed">
                      Registro oficial de acuerdos de cooperación académica y científica.
                    </p>
                  </div>
                  
                  {/* Status Legend */}
                  <div className="flex flex-wrap gap-6 items-center bg-surface-container-low p-6 rounded-2xl border border-outline-variant/15 mb-12">
                    <span className="text-xs font-bold text-secondary uppercase tracking-widest mr-2">Estado:</span>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-blue-400"></span>
                      <span className="text-sm font-bold text-on-surface">Pregrado</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-orange-400"></span>
                      <span className="text-sm font-bold text-on-surface">Posgrado</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <article className="bg-white rounded-2xl p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden group hover:shadow-xl transition-all">
                      <div className="flex items-start justify-between mb-6">
                        <img alt="UNMSM" className="h-16 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXpd2vaweaA7CkEmAhTc4_DqrmCdJLSKLHNDqL3Uz71kjXTYDghZLrEQEQe3HjndGrntEOs6ZwbISrFW6AZdctqq9lwVnX0aFbQRAuom0GOTnNfMD40OWsSlaK-7apO6Qc0_-NTdmGXONuLA1WeYU68YdgkVRQpRo65b71l8tmQAo8MO-LajcK87ZPb3ILTGwglHO4TQqyQRXrAEPl-KCtr2PERLUo2KhdHFTW7Lo6nrOu2fp7DlTp3NUB-texIoI3nNy87x2QA3xy"/>
                        <span className="bg-blue-100 text-blue-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">Pregrado</span>
                      </div>
                      <h3 className="text-xl font-black text-primary leading-tight mb-2">UNMSM</h3>
                      <p className="text-sm text-secondary font-medium mb-6 line-clamp-2">Universidad Nacional Mayor de San Marcos</p>
                      <button className="w-full bg-slate-900 text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined text-sm">description</span> Ver PDF
                      </button>
                    </article>
                    <article className="bg-white rounded-2xl p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden group hover:shadow-xl transition-all">
                      <div className="flex items-start justify-between mb-6">
                        <img alt="UPCH" className="h-16 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqAV7IqB8nC8ap4clFp4h0AeKrCM2XTksR40x1czHoKp-eqDsBYDZiceSrLwLMLfEFNUs162M9TYkZy041JTrCLZDaf110fWmqeQ1tbSz5fkN13-LXK8uOQidwgelW_t2so702ge9BMFAgcDygZG07yNBGPIVxBYSqJpj0C7xHr07D0V_WdXccrN8jbt4YaKT48hvlE6zmpzX60dw528Fq0trxWutIgH044gep0Fj3CjE81vtpgse1nybQqvzQQLiwZK6d2B8H6oax"/>
                        <span className="bg-orange-100 text-orange-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">Posgrado</span>
                      </div>
                      <h3 className="text-xl font-black text-primary leading-tight mb-2">UPCH</h3>
                      <p className="text-sm text-secondary font-medium mb-6 line-clamp-2">Universidad Peruana Cayetano Heredia</p>
                      <button className="w-full bg-slate-900 text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined text-sm">description</span> Ver PDF
                      </button>
                    </article>
                  </div>
                </div>
              )}

              {/* Tab: Pregrado */}
              {programasSubTab === 'pregrado' && (
                <div className="animate-in fade-in slide-in-from-left-5 duration-500">
                  <div className="mb-12">
                    <h2 className="text-3xl font-headline font-bold tracking-tight text-primary">Programación según Campo Clínico</h2>
                    <p className="text-on-surface-variant mt-2">Detalle de rotaciones y prácticas pre-profesionales.</p>
                  </div>
                  <div className="space-y-4 max-w-4xl">
                    <details className="group bg-surface-container-low rounded-xl border border-outline-variant/15 overflow-hidden">
                      <summary className="w-full flex justify-between items-center px-8 py-6 text-left cursor-pointer list-none text-on-surface font-bold text-lg hover:bg-primary/5 transition-colors">
                        Medicina Humana (Internado y Externado)
                        <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                      </summary>
                      <div className="px-8 pb-6 text-secondary text-sm leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300 border-t border-outline-variant/5 pt-4">
                        Calendario detallado de rotaciones por neurología clínica y neurocirugía.
                        <div className="mt-6">
                          <button className="bg-primary text-white px-6 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary-container transition-all">
                            Descargar Cronograma <span className="material-symbols-outlined text-sm">download</span>
                          </button>
                        </div>
                      </div>
                    </details>
                    <details className="group bg-surface-container-low rounded-xl border border-outline-variant/15 overflow-hidden">
                      <summary className="w-full flex justify-between items-center px-8 py-6 text-left cursor-pointer list-none text-on-surface font-bold text-lg hover:bg-primary/5 transition-colors">
                        Enfermería e Internado
                        <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                      </summary>
                      <div className="px-8 pb-6 text-secondary text-sm leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300 border-t border-outline-variant/5 pt-4">
                        Prácticas enfocadas en cuidados críticos neurológicos.
                      </div>
                    </details>
                  </div>
                </div>
              )}

              {/* Tab: Segunda Especialidad */}
              {programasSubTab === 'segunda' && (
                <div className="animate-in fade-in slide-in-from-right-5 duration-500">
                  <div className="mb-12">
                    <h2 className="text-3xl font-headline font-bold text-primary tracking-tight text-center">Programas de Residentado Médico</h2>
                    <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <article className="bg-white rounded-3xl p-8 border border-outline-variant/10 shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">neurology</span>
                      </div>
                      <h3 className="text-2xl font-black text-primary mb-4">Neurología</h3>
                      <p className="text-secondary text-sm leading-relaxed mb-8">Especialización de 3 años en neurología clínica integral.</p>
                      <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-on-surface-variant">
                        <span>3 Años</span>
                        <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
                      </div>
                    </article>
                    <article className="bg-white rounded-3xl p-8 border border-outline-variant/10 shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">child_care</span>
                      </div>
                      <h3 className="text-2xl font-black text-primary mb-4">Neuropediatría</h3>
                      <p className="text-secondary text-sm leading-relaxed mb-8">Subespecialidad de 2 años en neurología infantil.</p>
                      <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-on-surface-variant">
                        <span>2 Años</span>
                        <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
                      </div>
                    </article>
                    <article className="bg-white rounded-3xl p-8 border border-outline-variant/10 shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">surgical</span>
                      </div>
                      <h3 className="text-2xl font-black text-primary mb-4">Neurocirugía</h3>
                      <p className="text-secondary text-sm leading-relaxed mb-8">Entrenamiento quirúrgico de 5 años de alta complejidad.</p>
                      <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-on-surface-variant">
                        <span>5 Años</span>
                        <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
                      </div>
                    </article>
                  </div>
                </div>
              )}

              {/* Tab: Disponibilidad */}
              {programasSubTab === 'disponibilidad' && (
                <div className="animate-in fade-in slide-in-from-bottom-5 duration-500">
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="material-symbols-outlined text-primary text-3xl">calendar_month</span>
                        <h2 className="text-3xl font-black text-primary tracking-tighter uppercase italic">Disponibilidad Académica 2025</h2>
                      </div>
                      <p className="text-on-surface-variant font-bold text-xs uppercase tracking-[0.2em]">Consulte vacantes para el año lectivo seleccionado</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-8 bg-surface-container-low px-6 py-3 rounded-2xl border border-outline-variant/10 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-green-500"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Disponible</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-amber-500"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Limitado</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-red-500"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Lleno</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative rounded-3xl border border-outline-variant/10 shadow-2xl bg-white overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-center border-collapse">
                        <thead>
                          <tr className="bg-slate-50/50">
                            <th className="sticky left-0 bg-slate-50 z-10 px-8 py-6 text-left text-[10px] font-black uppercase tracking-[0.2em] text-secondary border-b border-r border-outline-variant/10">Subespecialidad</th>
                            {['Ene 25', 'Feb 25', 'Mar 25', 'Abr 25', 'May 25', 'Jun 25', 'Jul 25', 'Ago 25', 'Sep 25'].map(month => (
                              <th key={month} className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-secondary border-b border-outline-variant/10">{month}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                          {[
                            { name: 'Epilepsia', status: ['L', 'L', 'L', 'D', 'L', 'L', 'L', 'D', 'L'] },
                            { name: 'Neurovasculares', status: ['L', 'D', 'L', 'L', 'L', 'D', 'L', 'D', 'L'] },
                            { name: 'Neuropediatría', status: ['L', 'F', 'L', 'D', 'L', 'F', 'L', 'F', 'L'] },
                            { name: 'Movimientos Involuntarios', status: ['L', 'D', 'L', 'F', 'L', 'D', 'L', 'F', 'L'] },
                            { name: 'Neuroinmunología', status: ['L', 'L', 'L', 'D', 'L', 'F', 'L', 'D', 'L'] }
                          ].map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                              <td className="sticky left-0 bg-white z-10 px-8 py-6 text-left font-black text-secondary italic border-r border-outline-variant/10">{row.name}</td>
                              {row.status.map((st, sidx) => (
                                <td key={sidx} className="px-6 py-6">
                                  <div className="flex justify-center">
                                    {st === 'D' && (
                                      <div className="size-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-200">
                                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                                      </div>
                                    )}
                                    {st === 'L' && (
                                      <div className="size-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-200">
                                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>warning</span>
                                      </div>
                                    )}
                                    {st === 'F' && (
                                      <div className="size-10 rounded-full bg-red-50 flex items-center justify-center text-red-600 border border-red-200">
                                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>close</span>
                                      </div>
                                    )}
                                  </div>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-12 p-8 bg-surface-container-high rounded-3xl border border-outline-variant/15 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                      <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-3xl">info</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-on-surface">¿Deseas postular a una rotación?</h4>
                        <p className="text-on-surface-variant text-sm mt-1">Los trámites se realizan exclusivamente vía Mesa de Partes del INCN.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowReqModal(true)}
                      className="bg-primary text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-primary-container transition-all flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-lg">list_alt</span>
                      Ver Requisitos de Postulación
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Content Area for Investigacion */}
        {mainTab === 'investigacion' && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Hero Section */}
            <section className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-24">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-primary/5 rounded-3xl -z-10 translate-x-4 translate-y-4"></div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-8">
                  <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>science</span>
                    Ciencia y Ética
                  </div>
                  <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter text-primary leading-tight">
                    Unidad de Investigación y Ética
                  </h1>
                  <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                    Fomentamos la investigación clínica y neurológica de alto impacto, garantizando el rigor metodológico y el cumplimiento de los más altos estándares éticos nacionales e internacionales.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-primary-container transition-all shadow-lg cursor-pointer">
                      Ver Lineamientos
                    </button>
                    <button className="bg-surface-container-high text-on-surface px-8 py-3 rounded-md font-bold hover:bg-surface-dim transition-all cursor-pointer">
                      Conocer al Equipo
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5 relative">
                  <div className="aspect-[4/5] bg-surface-container-low rounded-2xl overflow-hidden shadow-2xl">
                    <img alt="Investigador" className="w-full h-full object-cover grayscale brightness-95 contrast-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEWJ7amknvjtSio5BzLDQIo-uKn-kGXq_mRYfN8F8XKAhtoyJhcugrak8MB_kN6uiKwDa1XOX8PMBEGuasHiWcq6Ehrh1ZBmsIlU1M2ylyce5heqyqlO9xhXp96QXIhmkVMFbXTOxAxPH_BRqxWlXy5SUmK38WrDlHPxZ2a9SZkR9mgv45SLcxwg22hoOtGaOodKJ1zYaUUJjJkOg50p8OF-JUWsCM2j-jmJTS-kG-IdepQMI_4-LlGFoghlfV3yPk-sQ-XSBiJ7ta"/>
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs border border-outline-variant/10">
                    <div className="flex items-center gap-4">
                      <div className="bg-secondary-container p-3 rounded-md text-secondary">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                      </div>
                      <div>
                        <p className="font-bold text-on-surface text-sm">Aval Institucional</p>
                        <p className="text-xs text-on-surface-variant">Estándares Internacionales</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Bento Grid: Asesoría y Centros */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-24">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Project Advisory */}
                <div className="md:col-span-1 bg-surface-container-low p-10 rounded-2xl relative overflow-hidden group hover:bg-primary transition-all duration-500 cursor-pointer">
                  <div className="absolute top-0 right-0 p-6 opacity-5 transform translate-x-4 -translate-y-4 group-hover:opacity-15 transition-all duration-700">
                    <span className="material-symbols-outlined text-[8rem] text-primary group-hover:text-white">analytics</span>
                  </div>
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="bg-primary/10 group-hover:bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center text-primary group-hover:text-white mb-8 transition-colors">
                      <span className="material-symbols-outlined">menu_book</span>
                    </div>
                    <h2 className="font-headline text-3xl font-bold text-on-surface group-hover:text-white mb-4 transition-colors">Asesoría de Proyectos</h2>
                    <p className="font-body text-on-surface-variant group-hover:text-white/80 mb-8 flex-grow transition-colors">
                      Brindamos acompañamiento metodológico especializado y soporte bioestadístico avanzado para garantizar el éxito y la rigurosidad científica.
                    </p>
                    <span className="inline-flex items-center gap-2 text-primary group-hover:text-white font-bold uppercase tracking-widest text-xs transition-colors">
                      Solicitar Asesoría <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Research Centers */}
                <div className="md:col-span-2 space-y-12">
                  <div>
                    <h2 className="font-headline text-3xl font-bold text-primary tracking-tight mb-2">Centros Básicos de Investigación</h2>
                    <p className="text-on-surface-variant font-medium">Áreas de especialización clínica y neurológica.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-xl border border-outline-variant/15 hover:shadow-xl hover:translate-y-[-4px] transition-all cursor-pointer">
                      <h3 className="font-bold text-secondary text-lg mb-2">Enfermedades Neuromusculares</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">Estudios clínicos y genéticos sobre patologías del nervio periférico y músculo.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-outline-variant/15 hover:shadow-xl hover:translate-y-[-4px] transition-all cursor-pointer">
                      <h3 className="font-bold text-secondary text-lg mb-2">Movimientos Involuntarios</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">Investigación en Parkinson, distonías y terapias de neuromodulación.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-outline-variant/15 hover:shadow-xl hover:translate-y-[-4px] transition-all cursor-pointer">
                      <h3 className="font-bold text-secondary text-lg mb-2">Enfermedades Degenerativas</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">Biomarcadores y progresión en Alzheimer y demencias relacionadas.</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl border-2 border-dashed border-outline-variant/30 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-slate-100 transition-colors">
                      <span className="material-symbols-outlined text-secondary mb-2 group-hover:scale-110 transition-transform">add_circle</span>
                      <span className="text-xs font-bold text-secondary uppercase tracking-widest">Ver todas las áreas</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CIEI Section */}
            <section className="bg-surface-container-low py-24">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="bg-white rounded-3xl p-8 md:p-16 shadow-lg">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-outline-variant/20 pb-8">
                    <div className="max-w-3xl">
                      <div className="inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest mb-4">
                        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>gavel</span>
                        CIEI
                      </div>
                      <h2 className="font-headline text-4xl font-black text-primary tracking-tight leading-tight">
                        Comité Institucional de Ética en Investigación
                      </h2>
                    </div>
                    <button className="mt-8 md:mt-0 bg-primary/5 text-primary px-6 py-3 rounded-md text-sm font-bold flex items-center gap-2 hover:bg-primary hover:text-white transition-all cursor-pointer">
                      <span className="material-symbols-outlined text-sm">download</span>
                      Formatos CIEI
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* CIEI Navigation */}
                    <div className="lg:col-span-4 space-y-3">
                      <div className="bg-primary/5 p-5 rounded-xl border-l-4 border-primary cursor-pointer flex justify-between items-center group">
                        <span className="font-bold text-primary">Miembros del Comité</span>
                        <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">chevron_right</span>
                      </div>
                      <div className="p-5 rounded-xl hover:bg-slate-50 cursor-pointer flex justify-between items-center group transition-colors">
                        <span className="font-bold text-secondary">Cronograma Anual</span>
                        <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
                      </div>
                      <div className="p-5 rounded-xl hover:bg-slate-50 cursor-pointer flex justify-between items-center group transition-colors">
                        <span className="font-bold text-secondary">Lineamientos Éticos</span>
                        <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
                      </div>
                    </div>

                    {/* CIEI Timeline */}
                    <div className="lg:col-span-8">
                      <h3 className="font-headline text-2xl font-bold text-primary mb-10">Proceso para Trámites y Enmiendas</h3>
                      <div className="space-y-12 relative before:absolute before:left-6 before:top-0 before:bottom-0 before:w-0.5 before:bg-outline-variant/30">
                        <div className="relative pl-16">
                          <div className="absolute left-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold z-10 shadow-lg">1</div>
                          <div>
                            <h4 className="font-bold text-xl text-on-surface mb-2">Presentación de Solicitud</h4>
                            <p className="text-on-surface-variant text-sm leading-relaxed">
                              Ingreso por mesa de partes virtual con el formato F-CIEI-05 debidamente completado y firmado por el investigador principal.
                            </p>
                          </div>
                        </div>
                        <div className="relative pl-16">
                          <div className="absolute left-0 w-12 h-12 bg-white border-2 border-primary text-primary rounded-full flex items-center justify-center font-bold z-10">2</div>
                          <div>
                            <h4 className="font-bold text-xl text-on-surface mb-2">Revisión Técnica</h4>
                            <p className="text-on-surface-variant text-sm leading-relaxed">
                              Evaluación de completitud administrativa y técnica por la secretaría técnica del comité en un plazo de 5 días hábiles.
                            </p>
                          </div>
                        </div>
                        <div className="relative pl-16">
                          <div className="absolute left-0 w-12 h-12 bg-white border-2 border-primary text-primary rounded-full flex items-center justify-center font-bold z-10">3</div>
                          <div>
                            <h4 className="font-bold text-xl text-on-surface mb-2">Dictamen de Sesión</h4>
                            <p className="text-on-surface-variant text-sm leading-relaxed">
                              Emisión de la constancia de aprobación u hoja de observaciones tras la sesión mensual ordinaria del pleno.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Members & Resources */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-7">
                  <h2 className="font-headline text-3xl font-black text-primary tracking-tight mb-12">Equipo de Trabajo</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl">JP</div>
                      <div>
                        <h4 className="font-bold text-on-surface">Dr. Juan Pérez Díaz</h4>
                        <p className="text-xs text-primary font-bold uppercase tracking-wider">Jefe de Unidad</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-14 h-14 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xl">MC</div>
                      <div>
                        <h4 className="font-bold text-on-surface">Dra. María Castro</h4>
                        <p className="text-xs text-secondary font-bold uppercase tracking-wider">Coord. CIEI</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-12">
                  <div className="bg-slate-900 p-8 rounded-3xl text-white">
                    <div className="flex items-center gap-3 mb-8">
                      <span className="material-symbols-outlined text-primary">folder_open</span>
                      <h3 className="font-headline text-xl font-bold">Recursos Académicos</h3>
                    </div>
                    <ul className="space-y-6">
                      <li className="flex items-start gap-4 group cursor-pointer">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors">description</span>
                        <div>
                          <p className="font-bold group-hover:text-primary transition-colors">Guía de Protocolos</p>
                          <p className="text-xs text-slate-400">PDF • 2.4 MB</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4 group cursor-pointer">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors">description</span>
                        <div>
                          <p className="font-bold group-hover:text-primary transition-colors">Consentimiento Informado</p>
                          <p className="text-xs text-slate-400">DOCX • 1.1 MB</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="p-8 rounded-3xl border-2 border-dashed border-outline-variant/30 text-center">
                    <h3 className="font-bold text-lg mb-2">Buzón de Sugerencias</h3>
                    <p className="text-sm text-on-surface-variant mb-6">Ayúdenos a mantener los más altos estándares éticos.</p>
                    <button className="w-full py-3 bg-secondary text-white rounded-lg font-bold hover:bg-secondary/90 transition-all cursor-pointer">
                      Enviar Mensaje Anónimo
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
        {/* Content Area for Academica */}
        {mainTab === 'academica' && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Hero Section */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 lg:pt-20 w-full mb-12">
              <div className="flex flex-col lg:flex-row gap-12 items-center bg-surface-container-low rounded-3xl p-8 lg:p-16 border border-outline-variant/10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
                <div className="lg:w-1/2 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-semibold tracking-wide uppercase">
                    <span className="material-symbols-outlined text-sm">school</span>
                    Cátedra Médica Institucional
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-headline font-extrabold tracking-tight text-primary leading-tight">
                    Actividad Académica <br /> <span className="text-on-surface-variant font-light">Especializada</span>
                  </h1>
                  <p className="text-lg text-secondary leading-relaxed max-w-xl">
                    Fomentando la excelencia en neurociencias a través del análisis clínico continuo, la investigación metodológica y la formación especializada de vanguardia.
                  </p>
                </div>
                <div className="lg:w-1/2 w-full relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative group">
                    <img alt="Academia" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMUQmazSfSGgCnJzq3Z3AW4tAwZgZR5XEifkEXskJqFiEL_FOAFnkXFsh83U0jxChCoRPnPqbWAsSuTyyDZNrrU8VXH41FH54BGEHpslP18QBgr1GLwjK9ZU0OukPaGr46_AxUNT4mL5EeN-PH3P5xOaPyLN5F7SaqRL9xGvwmmtnSzk2QsWbyRdyJyRV-Pjg_SF927YFpZE3jNLqLEejk1682NLwqOCsylN1Y8Sw86ISSsZ6QAIQRwAjKmpiJpI0LXZQsXR-xW4K8" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-8">
                      <div className="text-white">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] mb-1">Aula Magna</p>
                        <p className="text-lg font-medium opacity-90">Formación Neurológica Continua</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Sub-Tabs Navigation */}
            <section className="bg-surface-container-lowest border-y border-outline-variant/15 sticky top-20 z-40">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-wrap">
                <button
                  onClick={() => setAcademicaSubTab('conversatorios')}
                  className={`px-8 py-5 text-sm font-bold tracking-wide uppercase transition-all flex items-center gap-2 ${academicaSubTab === 'conversatorios' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">groups</span>
                  Conversatorios
                </button>
                <button
                  onClick={() => setAcademicaSubTab('casos')}
                  className={`px-8 py-5 text-sm font-bold tracking-wide uppercase transition-all flex items-center gap-2 ${academicaSubTab === 'casos' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">clinical_notes</span>
                  Casos del Mes
                </button>
                <button
                  onClick={() => setAcademicaSubTab('cursos')}
                  className={`px-8 py-5 text-sm font-bold tracking-wide uppercase transition-all flex items-center gap-2 ${academicaSubTab === 'cursos' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">local_library</span>
                  Cursos (SIMR)
                </button>
                <button
                  onClick={() => setAcademicaSubTab('publicaciones')}
                  className={`px-8 py-5 text-sm font-bold tracking-wide uppercase transition-all flex items-center gap-2 ${academicaSubTab === 'publicaciones' ? 'border-b-4 border-primary text-primary bg-primary/5' : 'text-secondary hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm">article</span>
                  Publicaciones
                </button>
              </div>
            </section>

            {/* Sub-items Content Area */}
            <div className="max-w-[1440px] mx-auto py-16 px-6 md:px-12">
              {academicaSubTab === 'conversatorios' && (
                <div className="animate-in fade-in slide-in-from-left-5 duration-500">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8">
                      <div className="mb-12">
                        <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-4">
                          Conversatorios Clínicos (Miércoles Institucionales)
                        </h2>
                        <p className="text-xl text-secondary leading-relaxed max-w-3xl">
                          Actividad académica obligatoria para la discusión de casos clínicos por servicios, fomentando el análisis crítico y la actualización científica en neurología.
                        </p>
                        <div className="flex flex-wrap gap-4 mt-8">
                          <button className="flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-xl font-bold font-inter editorial-shadow hover:translate-y-[-2px] transition-all cursor-pointer">
                            <span className="material-symbols-outlined">assignment_turned_in</span>
                            Formulario de Registro de Asistencia
                          </button>
                          <button className="flex items-center gap-2 bg-secondary text-white px-8 py-4 rounded-xl font-bold font-inter editorial-shadow hover:translate-y-[-2px] transition-all cursor-pointer">
                            <span className="material-symbols-outlined">rate_review</span>
                            Evaluación de la Actividad
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-on-surface mb-8 flex items-center gap-3">
                          <span className="w-8 h-1 bg-primary"></span>
                          Programación Anual 2024
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                          <div className="bg-white p-6 rounded-xl border border-outline-variant/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors group">
                            <div className="flex items-center gap-6">
                              <div className="flex-shrink-0 w-16 h-16 bg-surface-container-high rounded-lg flex flex-col items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                <span className="text-xs font-bold uppercase">Oct</span>
                                <span className="text-2xl font-black">23</span>
                              </div>
                              <div>
                                <h4 className="text-lg font-bold text-on-surface">Departamento de Neuropediatría</h4>
                                <p className="text-secondary text-sm">Responsable: Dr. Santos Loli</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="px-4 py-1.5 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full">Presencial</span>
                              <span className="material-symbols-outlined text-outline">more_vert</span>
                            </div>
                          </div>
                          <div className="bg-white p-6 rounded-xl border border-outline-variant/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors group border-l-4 border-primary">
                            <div className="flex items-center gap-6">
                              <div className="flex-shrink-0 w-16 h-16 bg-primary text-white rounded-lg flex flex-col items-center justify-center">
                                <span className="text-xs font-bold uppercase">Nov</span>
                                <span className="text-2xl font-black">06</span>
                              </div>
                              <div>
                                <h4 className="text-lg font-bold text-on-surface">Servicio de Movimientos Involuntarios</h4>
                                <p className="text-secondary text-sm">Responsable: Dr. Carlos Cosentino</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-full">Próximo</span>
                              <span className="material-symbols-outlined text-outline">more_vert</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-4 space-y-12">
                      <div>
                        <h3 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary">history</span>
                          Histórico y Normativa
                        </h3>
                        <div className="space-y-4">
                          <details className="group bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/5 shadow-sm" open>
                            <summary className="flex justify-between items-center p-5 cursor-pointer list-none font-bold text-secondary group-hover:bg-surface-container-high transition-colors">
                              Programación 2024
                              <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                            </summary>
                            <div className="p-5 pt-0 text-sm text-on-surface-variant border-t border-outline-variant/5">
                              <ul className="space-y-3">
                                <li className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors">
                                  <span className="material-symbols-outlined text-xs">description</span> Cronograma I Semestre
                                </li>
                                <li className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors">
                                  <span className="material-symbols-outlined text-xs">description</span> Cronograma II Semestre
                                </li>
                              </ul>
                            </div>
                          </details>
                          <details className="group bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/5 shadow-sm">
                            <summary className="flex justify-between items-center p-5 cursor-pointer list-none font-bold text-secondary group-hover:bg-surface-container-high transition-colors">
                              Reglamentos
                              <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                            </summary>
                            <div className="p-5 pt-0 text-sm text-on-surface-variant border-t border-outline-variant/5">
                              <p className="leading-relaxed">Normas obligatorias para ponentes y asistentes de los conversatorios.</p>
                            </div>
                          </details>
                        </div>
                      </div>

                      <div className="bg-primary p-8 rounded-3xl text-white editorial-shadow relative overflow-hidden">
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                        <h4 className="text-2xl font-bold mb-4 font-headline tracking-tight">¿Necesita Certificación?</h4>
                        <p className="text-white/80 mb-6 text-sm leading-relaxed">
                          Asistencia mínima del 80% requerida.
                        </p>
                        <a className="inline-flex items-center gap-2 font-bold hover:translate-x-1 transition-all cursor-pointer" href="#">
                          Consultar mi estado <span className="material-symbols-outlined">arrow_forward</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {academicaSubTab === 'casos' && (
                <div className="animate-in fade-in slide-in-from-right-5 duration-500">
                  <div className="flex justify-between items-end mb-12">
                    <div>
                      <h2 className="text-4xl font-extrabold text-primary mb-2">Casos del Mes</h2>
                      <p className="text-on-surface-variant text-lg">Análisis clínico-patológico de alta complejidad científica.</p>
                    </div>
                    <button className="text-secondary hover:text-primary font-bold flex items-center gap-2 transition-colors">
                      Ver Repositorio Histórico <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <article className="group relative rounded-3xl overflow-hidden aspect-video bg-surface-container-low shadow-lg border border-outline-variant/10">
                      <img alt="Case 1" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3H0Fupn-OGoohYn_aJ_kgxCgCyzRIB18OrKc_LFjvpCy99FFwL5tgpPLMe8Z19_tv98QoVOh1ZsWTlsAYx1XweZ4r-oms1CByG6dQIp8ClC-O_weyU4qKiU-BnXmpKY8Yi2WzMpK2UbpSNblzsaAIYOYGer6NuZvUCm85JgylT9Tm2QUocHcEe5WWFZDVgousHJ2rfvK9QO4dIlvdKzfNWeoGAwR-yQT2SxDMGsxawicFi66wt4Xc3jYNYpYP2l8j8UNs164fycps" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-10 flex flex-col justify-end">
                        <div className="flex gap-2 mb-4">
                          <span className="bg-primary text-white text-[10px] uppercase font-black px-3 py-1 rounded-full tracking-wider">Neuropatología</span>
                          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] uppercase font-black px-3 py-1 rounded-full tracking-wider">Oct 2024</span>
                        </div>
                        <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-primary-fixed transition-colors">
                          Síndrome de Guillain-Barré atípico: Presentación clínica y manejo avanzado
                        </h3>
                        <p className="text-white/60 mt-4 text-sm line-clamp-2">Análisis detallado de la variabilidad clínica y los desafíos en el diagnóstico diferencial electrofisiológico.</p>
                      </div>
                    </article>
                    <article className="group relative rounded-3xl overflow-hidden aspect-video bg-surface-container-low shadow-lg border border-outline-variant/10">
                      <img alt="Case 2" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBv9y5xjsrNWGbKMGsvQnPgF2liWnBue5Mq1s4FBnA0lwwdsrlS3KQxPOoCvwABRaCUa3INfDbRjJx1lwYQ0OWPv1JYTOLwGvitAqrX_c4QMGxMYPVr_ocyDSSv0-IEgy6JI-GfkcxcuXKhpjmuAqGDAN2F31dIMIV9RGkd4tbEtl8NWZxNXl1QWts5abcr3Wya50Tp-oUn_3J4heBb57Ip5TunfccRKpWBOW6hj8bhKO3vHU319tWTJClZgFeSJo0Bp4bXVk8YBf5" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-10 flex flex-col justify-end">
                        <div className="flex gap-2 mb-4">
                          <span className="bg-secondary-container text-on-secondary-container text-[10px] uppercase font-black px-3 py-1 rounded-full tracking-wider">Neuroinfección</span>
                          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] uppercase font-black px-3 py-1 rounded-full tracking-wider">Sep 2024</span>
                        </div>
                        <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-primary-fixed transition-colors">
                          Meningoencefalitis viral de curso rápido en paciente inmunocomprometido
                        </h3>
                        <p className="text-white/60 mt-4 text-sm line-clamp-2">Estudio de caso sobre la correlación radiológica y los hallazgos en líquido cefalorraquídeo.</p>
                      </div>
                    </article>
                  </div>
                </div>
              )}

              {academicaSubTab === 'cursos' && (
                <div className="animate-in fade-in slide-in-from-left-5 duration-500">
                  <div className="flex justify-between items-end mb-12">
                    <div>
                      <h2 className="text-4xl font-extrabold text-primary mb-2">Formación Médica Continua</h2>
                      <p className="text-on-surface-variant text-lg">Cursos de especialización y actualización en neurociencias.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-surface-container-low p-8 rounded-3xl border-l-8 border-primary shadow-lg group hover:bg-white transition-all cursor-pointer">
                      <div className="flex justify-between items-start mb-6">
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">Inscripciones Abiertas</span>
                        <div className="bg-primary text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold">SIMR</div>
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">Semana del Médico Residente (SIMR 2024)</h3>
                      <p className="text-secondary mt-4 leading-relaxed">
                        El evento académico más importante del año para el residentado médico del INCN. Conferencias magistrales, talleres prácticos y concurso de investigación.
                      </p>
                      <div className="flex items-center gap-6 mt-8 pt-6 border-t border-outline-variant/10">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary">calendar_month</span>
                          <span className="text-sm font-bold text-secondary">15 - 19 Noviembre</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary">location_on</span>
                          <span className="text-sm font-bold text-secondary">Auditorio Principal</span>
                        </div>
                      </div>
                      <button className="w-full mt-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-container transition-all editorial-shadow flex items-center justify-center gap-2">
                        Ficha de Inscripción <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>

                    <div className="bg-surface-container-low p-8 rounded-3xl border-l-8 border-secondary shadow-lg group hover:bg-white transition-all cursor-pointer">
                      <div className="flex justify-between items-start mb-6">
                        <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">Curso Académico</span>
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface group-hover:text-secondary transition-colors">Actualización en Neurología Clínica</h3>
                      <p className="text-secondary mt-4 leading-relaxed">
                        Programa intensivo diseñado para médicos generales y especialistas interesados en los últimos avances del diagnóstico neurológico.
                      </p>
                      <div className="flex items-center gap-6 mt-8 pt-6 border-t border-outline-variant/10">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-secondary">calendar_month</span>
                          <span className="text-sm font-bold text-secondary">Inicio: 01 Diciembre</span>
                        </div>
                      </div>
                      <button className="w-full mt-8 py-4 bg-secondary text-white rounded-xl font-bold hover:bg-slate-800 transition-all editorial-shadow flex items-center justify-center gap-2">
                        Ver Plan de Estudios <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {academicaSubTab === 'publicaciones' && (
                <div className="animate-in fade-in slide-in-from-right-5 duration-500">
                  <div className="flex justify-between items-baseline mb-12 border-b border-outline-variant/20 pb-6">
                    <h2 className="text-4xl font-extrabold text-primary">Producción Científica</h2>
                    <a className="text-secondary hover:text-primary font-bold transition-colors flex items-center gap-2" href="#">
                      Repositorio Institucional (Cybertesis) <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                  </div>
                  <div className="space-y-6">
                    <article className="bg-white p-8 rounded-3xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                      <div className="flex gap-8">
                        <div className="hidden md:flex flex-shrink-0 w-20 h-24 bg-surface-container-high rounded-lg flex-col items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                          <span className="material-symbols-outlined text-3xl">article</span>
                        </div>
                        <div className="flex-grow">
                          <h4 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors leading-tight mb-4">
                            Evaluación longitudinal de marcadores inflamatorios en pacientes con esclerosis múltiple recaída-remisión: Estudio descriptivo 2020-2023
                          </h4>
                          <p className="text-secondary text-sm font-medium mb-6">Revista Peruana de Neurología • Octubre 2024</p>
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <div className="flex -space-x-3">
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs font-bold">RM</div>
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold">+2</div>
                              </div>
                              <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest leading-none">Mendoza R, D'souza F, et al.</span>
                            </div>
                            <button className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">
                              Descargar PDF <span className="material-symbols-outlined text-sm">download</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>

                    <article className="bg-white p-8 rounded-3xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                      <div className="flex gap-8">
                        <div className="hidden md:flex flex-shrink-0 w-20 h-24 bg-surface-container-high rounded-lg flex-col items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                          <span className="material-symbols-outlined text-3xl">article</span>
                        </div>
                        <div className="flex-grow">
                          <h4 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors leading-tight mb-4">
                            Impacto de la intervención temprana en rehabilitación post-ictus isquémico agudo territorial: Seguimiento a 12 meses
                          </h4>
                          <p className="text-secondary text-sm font-medium mb-6">Journal of Clinical Neuroscience • Septiembre 2024</p>
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <div className="flex -space-x-3">
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs font-bold">LC</div>
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold">+3</div>
                              </div>
                              <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest leading-none">Castro L, Vigil G, et al.</span>
                            </div>
                            <button className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">
                              Descargar PDF <span className="material-symbols-outlined text-sm">download</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal de Requisitos de Postulación */}
      {showReqModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 animate-in fade-in duration-300">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            onClick={() => setShowReqModal(false)}
          ></div>
          <div className="relative w-full max-w-xl bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
            <div className="bg-gradient-to-br from-red-950 via-slate-900 to-slate-900 p-10 flex-grow">
              <div className="flex justify-between items-start mb-12">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-red-500 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                  <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Documentos Requeridos</h3>
                </div>
                <button 
                  onClick={() => setShowReqModal(false)}
                  className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <ul className="space-y-6">
                {[
                  'Carta de presentación institucional',
                  'Póliza de seguro complementario (SCTR/VIDA)',
                  'Currículum Vitae descriptivo',
                  'Copia de DNI o Pasaporte',
                  'Constancia de Residentado'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 group">
                    <span className="material-symbols-outlined text-red-500 group-hover:translate-x-2 transition-transform duration-300">arrow_forward</span>
                    <span className="text-white/90 font-black text-sm uppercase tracking-widest">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-16 bg-white/5 rounded-2xl p-8 border border-white/10">
                <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.25em] leading-relaxed">
                  Los expedientes deben enviarse con al menos 60 días de anticipación a la fecha propuesta.
                </p>
              </div>
            </div>
            
            <div className="bg-slate-950 p-6 flex justify-center border-t border-white/5">
              <button 
                onClick={() => setShowReqModal(false)}
                className="text-white/40 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors"
              >
                Cerrar Ventana
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white w-full py-16 px-6 md:px-12 mt-auto">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="text-lg font-semibold text-white opacity-90 mb-6">INCN Docencia</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Instituto Nacional de Ciencias Neurológicas<br />
                Jr. Ancash 1271, Barrios Altos<br />
                Lima, Perú.
              </p>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">social_leaderboard</span>
                <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">mail</span>
                <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">language</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a className="hover:text-white transition-colors" href="#">Transparencia</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Contacto</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Mapa del Sitio</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Políticas de Privacidad</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Nuestros Aliados</h4>
              <div className="flex flex-wrap gap-6 opacity-40 hover:opacity-100 transition-opacity">
                <img
                  alt="CONCYTEC"
                  className="h-8 brightness-0 invert"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1y2Y46C_9str1hux3sShVrsih4hEYpgEk3Nw0_ciVvlnWywdXMJ66jLhUupLBInlNDB1XMiQ97pgsHH7gcHwLvDN5OdloQTa8EwFjYX6z0e8tLCtQhxcqtt0d3GkmTIHAvfXgj7Dyfl6wB7NSOrjCdP1h3teg6CHSHtrB6c2OGUcDk9xr9_POpKgGRYxRLwZjfrbuCaNsF_OVkTOn84asFRPK8McFP_p_Is2tAOBnUFEV0ql2b7JosSi9Bx78qVPsux411lhN9gmv"
                />
                <img
                  alt="MINSA"
                  className="h-8 brightness-0 invert"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgnebGdMUgdl7t4he6EVM1BGB3GTr_aJi9TvfhsR11fNYNvfRcJGJO2rsfvk58dtKvyaCXuo6MU9R0xPJ2PWMHuFHdm5RcTHpTbqhFuhzFhGQHFLQutk__K0_RUVlvo3dSDoLttwtn7sqTTyxVgyH5pZYXUR4iWkEoB3awPY69IPFFHXbrUwQFrdqswZfdlFkQ0OcPlbQ0G2Ephu3ZsFX7X3gkiONDXWaMYDsTVqPOyShg_xt9aw2Dra0TCD2TYgBKtCF8ZH1q-N44"
                />
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs font-inter tracking-wide">
              © 2024 Instituto Nacional de Ciencias Neurológicas - Unidad de Docencia. Ministerio de Salud, Perú.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Servidor Activo</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
