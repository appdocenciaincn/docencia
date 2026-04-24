import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';

/**
 * Portal de Rotaciones Externas - INCN.
 * Permite a residentes de otras instituciones consultar disponibilidad y enviar solicitudes.
 */
const ExternalRotationPortal = () => {
    const navigate = useNavigate();
    const [selectedYear, setSelectedYear] = useState(2025);

    // Meses del año para la cabecera de la tabla
    const months = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    return (
        <div className="bg-slate-50 dark:bg-slate-950 font-['Public_Sans'] text-slate-900 dark:text-slate-100 min-h-screen">
            <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden transition-colors duration-300">
                
                {/* Header Institucional */}
                <header className="flex items-center justify-between whitespace-nowrap border-b border-primary/10 bg-white dark:bg-slate-900 px-4 md:px-10 py-3 sticky top-0 z-50 shadow-sm transition-colors duration-300">
                    <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/')}>
                        <img src={logo} alt="Logotipo INCN" className="size-10 object-contain" />
                        <div>
                            <h1 className="text-slate-900 dark:text-white text-lg font-black leading-tight tracking-tight uppercase italic transition-colors">
                                Docencia <span className="text-primary tracking-normal not-italic uppercase">/ OEAIDE</span>
                            </h1>
                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest hidden md:block transition-colors">Portal de Rotaciones Externas</p>
                        </div>
                    </div>
                    
                    <div className="flex flex-1 justify-end gap-8 items-center">
                        <nav className="hidden lg:flex items-center gap-8">
                            <a className="text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-widest hover:text-primary transition-colors" href="#availability">Disponibilidad</a>
                            <a className="text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-widest hover:text-primary transition-colors" href="#requirements">Requisitos</a>
                            <a className="text-slate-700 dark:text-slate-300 text-xs font-black uppercase tracking-widest hover:text-primary transition-colors" href="#faq">FAQ</a>
                        </nav>
                        <button className="flex items-center justify-center rounded-xl h-10 px-6 bg-primary text-white text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary/90 shadow-lg shadow-primary/20 active:scale-95">
                            Soporte Docencia
                        </button>
                    </div>
                </header>

                <main className="flex-1 flex justify-center py-8 md:py-16">
                    <div className="max-w-[1200px] w-full px-4 md:px-10 flex flex-col gap-12">
                        
                        {/* Hero Section */}
                        <div className="flex flex-col gap-6 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3 text-primary font-black text-[10px] uppercase tracking-[0.25em]">
                                <span className="material-symbols-outlined text-[16px] animate-pulse">new_releases</span>
                                Solicitud de Rotación Digital
                            </div>
                            <h1 className="text-slate-900 dark:text-white text-4xl md:text-6xl font-black leading-[1.1] tracking-tighter max-w-3xl italic uppercase transition-colors">
                                Gestión de Rotaciones <br/> <span className="text-primary not-italic uppercase tracking-normal">Externas</span>
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl font-medium leading-relaxed transition-colors">
                                Plataforma unificada para consulta de campos clínicos y envío formal de solicitudes para médicos residentes nacionales e internacionales.
                            </p>
                        </div>

                        {/* Matriz de Disponibilidad */}
                        <section id="availability" className="space-y-8 scroll-mt-24">
                            <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
                                <div className="text-center xl:text-left">
                                    <h2 className="text-slate-900 dark:text-white text-2xl font-black flex items-center justify-center xl:justify-start gap-3 italic uppercase tracking-tighter transition-colors">
                                        <span className="material-symbols-outlined text-primary text-3xl">calendar_month</span>
                                        Disponibilidad Académica {selectedYear}
                                    </h2>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1 ml-0 xl:ml-12 transition-colors">Consulte vacantes para el año lectivo seleccionado</p>
                                </div>
                                
                                <div className="flex flex-wrap items-center justify-center gap-6 p-2">
                                    {/* Selector de Año Premium */}
                                    <div className="flex p-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                                        {[2024, 2025, 2026].map((year) => (
                                            <button 
                                                key={year}
                                                onClick={() => setSelectedYear(year)}
                                                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                                                    selectedYear === year 
                                                    ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                                                    : 'text-slate-400 hover:text-primary hover:bg-primary/5'
                                                }`}
                                            >
                                                {year}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Leyenda */}
                                    <div className="flex gap-4 p-2.5 bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200/50 dark:border-slate-700/50 transition-colors shrink-0">
                                        <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"><div className="size-2.5 rounded bg-emerald-500 shadow-sm shadow-emerald-500/30"></div> Disponible</div>
                                        <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"><div className="size-2.5 rounded bg-amber-500 shadow-sm shadow-amber-500/30"></div> Limitado</div>
                                        <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"><div className="size-2.5 rounded bg-rose-500 shadow-sm shadow-rose-500/30"></div> Lleno</div>
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-none transition-all duration-300">
                                <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
                                    <table className="w-full text-left border-collapse min-w-[1400px]">
                                        <thead>
                                            <tr className="bg-slate-50/80 dark:bg-slate-800 transition-colors">
                                                <th className="sticky left-0 z-20 bg-slate-50 dark:bg-slate-800 px-8 py-6 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 shadow-[2px_0_10px_-2px_rgba(0,0,0,0.1)] transition-colors">Subespecialidad</th>
                                                {months.map((month, mIdx) => (
                                                    <th key={mIdx} className="px-4 py-6 text-slate-800 dark:text-slate-200 text-[9px] font-black uppercase tracking-[0.15em] border-b border-slate-100 dark:border-slate-800 text-center transition-colors min-w-[100px]">
                                                        {month.substring(0, 3)} {selectedYear.toString().substring(2)}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
                                            {[
                                                { area: 'Epilepsia', status: ['Disponible', 'Limitado', 'Lleno', 'Disponible', 'Disponible', 'Limitado', 'Disponible', 'Disponible', 'Lleno', 'Lleno', 'Disponible', 'Disponible'] },
                                                { area: 'Neurovasculares', status: ['Disponible', 'Disponible', 'Limitado', 'Limitado', 'Disponible', 'Disponible', 'Disponible', 'Disponible', 'Limitado', 'Limitado', 'Disponible', 'Disponible'] },
                                                { area: 'Neuropediatría', status: ['Lleno', 'Lleno', 'Disponible', 'Disponible', 'Lleno', 'Lleno', 'Lleno', 'Lleno', 'Disponible', 'Disponible', 'Disponible', 'Disponible'] },
                                                { area: 'Movimientos Involuntarios', status: ['Disponible', 'Disponible', 'Disponible', 'Lleno', 'Disponible', 'Disponible', 'Disponible', 'Lleno', 'Lleno', 'Disponible', 'Disponible', 'Disponible'] },
                                                { area: 'Neuroinmunología', status: ['Disponible', 'Limitado', 'Lleno', 'Disponible', 'Limitado', 'Lleno', 'Disponible', 'Disponible', 'Disponible', 'Disponible', 'Limitado', 'Limitado'] }
                                            ].map((row, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all group">
                                                    <td className="sticky left-0 z-10 bg-white dark:bg-slate-900 group-hover:bg-slate-50 dark:group-hover:bg-slate-800 transition-colors px-8 py-5 text-slate-900 dark:text-slate-200 font-black italic tracking-tighter group-hover:text-primary border-r border-slate-50 dark:border-slate-800 shadow-[2px_0_10px_-2px_rgba(0,0,0,0.1)]">
                                                        {row.area}
                                                    </td>
                                                    {row.status.map((stat, i) => {
                                                        // Simular variación según año para realismo visual en mock
                                                        const fakeStat = (selectedYear % 2 === 0 && i % 3 === 0) ? 'Lleno' : (selectedYear % 3 === 0 && i % 2 === 0) ? 'Limitado' : stat;
                                                        
                                                        return (
                                                            <td key={i} className="px-4 py-5 text-center">
                                                                <span className={`inline-flex items-center justify-center size-8 rounded-full text-[9px] font-black uppercase transition-all duration-500 border ${
                                                                    fakeStat === 'Disponible' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/30 dark:border-emerald-800/50 shadow-sm shadow-emerald-500/10' :
                                                                    fakeStat === 'Limitado' ? 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/30 dark:border-amber-800/50 shadow-sm shadow-amber-500/10' :
                                                                    'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/30 dark:border-rose-800/50 shadow-sm shadow-rose-500/10'
                                                                }`} title={fakeStat}>
                                                                    <span className="material-symbols-outlined text-[14px]">
                                                                        {fakeStat === 'Disponible' ? 'check' : fakeStat === 'Limitado' ? 'warning' : 'close'}
                                                                    </span>
                                                                </span>
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="p-5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic flex justify-center transition-colors">
                                    Nota: Los datos mostrados corresponden a la planificación oficial del año {selectedYear}.
                                </div>
                            </div>
                        </section>

                        {/* Formulario y Requisitos */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                            
                            <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-8 md:p-12 relative overflow-hidden group transition-all duration-300">
                                <div className="absolute top-0 right-0 size-64 bg-primary/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-all duration-500"></div>
                                <h2 className="text-slate-900 dark:text-white text-3xl font-black mb-10 flex items-center gap-4 italic uppercase tracking-tighter relative z-10 transition-colors">
                                    <span className="material-symbols-outlined text-primary text-4xl">edit_document</span>
                                    Ficha de Solicitud Digital
                                </h2>
                                
                                <form className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10" id="rotation-form" onSubmit={(e) => e.preventDefault()}>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombres y Apellidos</label>
                                        <input className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" placeholder="Dr. Juan Perez" type="text" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Correo Institucional</label>
                                        <input className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" placeholder="jperez@hospital.org" type="email" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Hospital de Origen / Universidad</label>
                                        <input className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" placeholder="Hospital Nacional Dos de Mayo" type="text" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Especialidad Original</label>
                                        <select className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                                            <option>Neurología</option>
                                            <option>Neurocirugía</option>
                                            <option>Pediatría</option>
                                            <option>Medicina Interna</option>
                                            <option>Psiquiatría</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Año de Residencia</label>
                                        <div className="grid grid-cols-4 gap-3">
                                            {['R1', 'R2', 'R3', 'R4'].map(year => (
                                                <label key={year} className="flex flex-col items-center justify-center h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent cursor-pointer hover:border-primary/30 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all group/year shadow-sm">
                                                    <input className="hidden" name="residency" type="radio" value={year} defaultChecked={year === 'R1'} />
                                                    <span className="text-xs font-black group-has-[:checked]/year:text-primary">{year}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Area Solicitada (INCN)</label>
                                        <select className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                                            <option>Epilepsia</option>
                                            <option>Neurovasculares</option>
                                            <option>Neuropediatría</option>
                                            <option>Movimientos Involuntarios</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Fecha Inicio</label>
                                        <input className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" type="date" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Fecha Fin</label>
                                        <input className="w-full h-12 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" type="date" />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Motivación y Objetivos Académicos</label>
                                        <textarea className="w-full px-5 py-4 rounded-3xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-primary/20 transition-all shadow-inner resize-none" placeholder="Describa brevemente su interés en este campo clínico..." rows="4"></textarea>
                                    </div>
                                    <div className="md:col-span-2 space-y-4">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Documentación Unificada (PDF)</label>
                                        <div className="flex items-center justify-center w-full group/upload">
                                            <label className="flex flex-col items-center justify-center w-full h-40 border-4 border-slate-100 dark:border-slate-800 border-dashed rounded-[2rem] cursor-pointer bg-slate-50/50 dark:bg-slate-900/30 hover:bg-primary/[0.02] hover:border-primary/20 transition-all">
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <span className="material-symbols-outlined text-slate-400 text-4xl mb-3 group-hover/upload:text-primary group-hover/upload:scale-110 transition-all">upload_file</span>
                                                    <p className="mb-2 text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-tight italic">Click para subir o arrastre el archivo</p>
                                                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-[0.2em]">Formato PDF (Máx. 10MB)</p>
                                                </div>
                                                <input className="hidden" type="file" />
                                            </label>
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl transition-colors">
                                        <input className="size-5 rounded-lg text-primary border-none focus:ring-primary/20 bg-white dark:bg-slate-700 shadow-sm mt-0.5" id="terms" type="checkbox" />
                                        <label className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed italic" htmlFor="terms">Declaro que la información proporcionada es fidedigna y cuento con la autorización de la jefatura de docencia de mi hospital de origen.</label>
                                    </div>
                                    <div className="md:col-span-2 pt-6">
                                        <button className="w-full h-16 bg-primary text-white font-black text-xs uppercase tracking-[0.3em] rounded-3xl shadow-2xl shadow-primary/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-4 group/submit" type="submit">
                                            Enviar Expediente Digital
                                            <span className="material-symbols-outlined text-white transition-transform group-hover/submit:translate-x-2">send</span>
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <aside id="requirements" className="lg:col-span-4 sticky top-28 space-y-8">
                                {/* Checklist de Progreso */}
                                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden transition-all duration-300">
                                    <div className="p-6 border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 transition-colors">
                                        <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3 italic transition-colors">
                                            <span className="material-symbols-outlined text-primary">analytics</span>
                                            Avance de Solicitud
                                        </h3>
                                    </div>
                                    <div className="p-8 space-y-6">
                                        {[
                                            { label: 'Datos Generales', done: true },
                                            { label: 'Hospital de Origen', done: true },
                                            { label: 'Planificación de Fechas', done: false },
                                            { label: 'Carga Académica (PDF)', done: false }
                                        ].map((step, i) => (
                                            <div key={i} className="flex items-center gap-4 group/step">
                                                <div className={`size-8 rounded-xl flex items-center justify-center transition-all ${step.done ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-300'}`}>
                                                    <span className="material-symbols-outlined text-lg">{step.done ? 'check_circle' : 'radio_button_unchecked'}</span>
                                                </div>
                                                <span className={`text-xs font-black uppercase tracking-widest ${step.done ? 'text-slate-800 dark:text-white' : 'text-slate-400'} transition-colors`}>{step.label}</span>
                                            </div>
                                        ))}
                                        <div className="pt-6">
                                            <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner transition-colors">
                                                <div className="h-full bg-primary w-1/4 transition-all duration-1000 shadow-lg shadow-primary/20"></div>
                                            </div>
                                            <p className="text-[10px] text-primary mt-3 uppercase font-black tracking-[0.25em] italic">Completado: 25%</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Requisitos Necesarios */}
                                <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group transition-all duration-300">
                                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,#9b1917,transparent)] opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
                                    <h3 className="font-black text-lg uppercase tracking-tighter mb-6 flex items-center gap-3 relative z-10 italic transition-colors">
                                        <span className="material-symbols-outlined text-primary">priority_high</span>
                                        Documentos Requeridos
                                    </h3>
                                    <ul className="space-y-5 relative z-10">
                                        {[
                                            'Carta de Presentación Institucional',
                                            'Póliza de Seguro Complementario (SCTR/Vida)',
                                            'Currículum Vitae Descriptivo',
                                            'Copia de DNI o Pasaporte',
                                            'Constancia de Residentado'
                                        ].map((req, i) => (
                                            <li key={i} className="flex items-start gap-3 group/li">
                                                <span className="material-symbols-outlined text-primary text-[18px] shrink-0 transition-transform group-hover/li:translate-x-1">arrow_forward</span>
                                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-300 group-hover:text-white transition-colors">{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-8 p-4 bg-white/10 rounded-2xl backdrop-blur-md relative z-10 border border-white/10 transition-colors">
                                        <p className="text-[10px] font-bold text-white/70 leading-relaxed uppercase tracking-tight">Los expedientes deben enviarse con al menos 60 días de anticipación a la fecha propuesta.</p>
                                    </div>
                                </div>
                            </aside>
                        </div>

                        {/* Información de Valor */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-slate-200 dark:border-slate-800 transition-colors">
                            {[
                                { icon: 'verified', title: 'Certificación Oficial', desc: 'Reciba una constancia validada por la Unidad de Docencia al completar su rotación.' },
                                { icon: 'history_edu', title: 'Supervisión Experta', desc: 'Entrenamiento guiado por especialistas certificados con amplia trayectoria clínica.' },
                                { icon: 'shield_moon', title: 'Entorno Seguro', desc: 'Protocolos de bioseguridad y acceso a infraestructura de alta especialización.' }
                            ].map((card, i) => (
                                <div key={i} className="flex flex-col gap-5 p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
                                    <div className="size-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-all duration-300 group-hover:rotate-12 group-hover:bg-primary group-hover:text-white">
                                        <span className="material-symbols-outlined text-3xl font-bold">{card.icon}</span>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter italic transition-colors">{card.title}</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed transition-colors">{card.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-12 px-4 md:px-10 mt-12 transition-colors duration-300 px-10">
                    <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-4">
                            <img src={logo} alt="Logo" className="size-8 grayscale opacity-50 transition-opacity hover:opacity-100" />
                            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-400 italic">Docencia / OEAIDE</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">© 2024 Instituto Nacional de Ciencias Neurológicas. Uso Exclusivo Profesional.</p>
                        <div className="flex gap-8">
                            <a className="text-slate-400 hover:text-primary transition-colors text-[10px] font-black uppercase tracking-widest" href="#">Privacidad</a>
                            <a className="text-slate-400 hover:text-primary transition-colors text-[10px] font-black uppercase tracking-widest" href="#">Términos</a>
                        </div>
                    </div>
                </footer>
            </div>
            
            {/* Fondo Decorativo */}
            <div className="fixed inset-0 -z-10 h-full w-full bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
            </div>
        </div>
    );
};

export default ExternalRotationPortal;
