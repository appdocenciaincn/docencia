import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.svg';

/**
 * Vista de Impresión de la Ficha del Residente - Versión Final Optimizada.
 * Corregida para asegurar 1 sola página y fidelidad total al diseño.
 */
const ResidentPrint = () => {
  const [resident, setResident] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('printResidentData');
    if (data) {
      setResident(JSON.parse(data));
    }
  }, []);

  if (!resident) {
    return <div className="p-10 text-center font-black uppercase text-slate-400">Cargando datos de impresión...</div>;
  }

  return (
    <div className="bg-white min-h-screen font-serif text-slate-900 p-0 md:p-8">
      {/* Action Toolbar (No-Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-end no-print p-4 bg-slate-50 rounded-xl border border-slate-200">
        <button 
          className="flex items-center gap-2 bg-[#aa0024] text-white px-6 py-2 rounded-lg font-bold shadow-sm hover:opacity-90 transition-all uppercase text-xs tracking-widest" 
          onClick={() => window.print()}
        >
          <span className="material-symbols-outlined text-lg">print</span>
          Confirmar e Imprimir
        </button>
      </div>

      {/* Main Printable Document */}
      <div className="print-container max-w-[210mm] mx-auto bg-white p-8 md:p-12 border border-slate-200 shadow-sm relative overflow-hidden">
        
        {/* Institutional Header */}
        <header className="flex justify-between items-center border-[#aa0024] border-b-2 pb-4 mb-6">
          <div className="flex items-center gap-4">
            <img src={logo} alt="INCN Logo" className="size-16 object-contain" />
            <div className="space-y-0">
              <h1 className="text-[10px] font-bold tracking-[0.1em] text-slate-500 uppercase leading-tight">Ministerio de Salud</h1>
              <h2 className="text-xs font-black tracking-tight text-[#aa0024] uppercase italic leading-tight">Instituto Nacional de Ciencias Neurológicas</h2>
              <p className="text-[8px] font-medium text-slate-400 uppercase tracking-widest">Oficina de Personal • Unidad de Capacitación</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-black text-slate-900 tracking-tighter italic leading-none">FICHA DE DATOS</div>
            <div className="text-[9px] font-bold text-white bg-[#aa0024] px-3 py-1 rounded-sm mt-1 inline-block uppercase tracking-widest">MÉDICO RESIDENTE 2024</div>
          </div>
        </header>

        {/* Content Wrapper to force 1 page */}
        <div className="space-y-6">
          {/* Profile Section */}
          <div className="grid grid-cols-[1fr_140px] gap-8">
            <div className="space-y-4">
              <div className="flex items-end gap-2">
                <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Apellidos y Nombres:</label>
                <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-sm font-bold uppercase italic text-slate-800">{resident.name}</div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">DNI / CE:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800">{resident.dni}</div>
                </div>
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Fecha Nac.:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800">{resident.birthDate || '15 / 05 / 1995'}</div>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Dirección:</label>
                <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800 italic">{resident.address || 'Av. Grau 828, Cercado de Lima'}</div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Teléfono:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800">{resident.phone}</div>
                </div>
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Correo:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800 italic">{resident.email}</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="w-[120px] h-[160px] border-2 border-slate-200 mx-auto overflow-hidden rounded-sm relative">
                <img 
                  className="w-full h-full object-cover print:grayscale" 
                  src={resident.img} 
                  alt="Foto"
                />
              </div>
              <p className="text-[6px] font-black text-slate-400 mt-1 uppercase tracking-widest">Foto Tamaño Pasaporte</p>
            </div>
          </div>

          {/* Academic Section */}
          <section>
            <div className="bg-slate-50 px-3 py-1 mb-3 border-l-4 border-[#aa0024] flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px] text-[#aa0024]">school</span>
              <h3 className="text-[9px] font-black text-slate-800 uppercase tracking-widest">
                1. Información Académica y Profesional
              </h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-end gap-2">
                <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Especialidad:</label>
                <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold uppercase italic text-[#aa0024]">{resident.specialty}</div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Universidad:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800 uppercase">{resident.uni}</div>
                </div>
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Año Ingreso:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800">2024</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">CMP:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800">{resident.cmp || '078901'}</div>
                </div>
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">RNE:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800 italic">Pendiente</div>
                </div>
                <div className="flex items-end gap-2">
                  <label className="text-[8px] font-black text-slate-400 uppercase whitespace-nowrap tracking-widest">Régimen:</label>
                  <div className="border-b border-dotted border-slate-400 flex-1 h-5 text-xs font-bold text-slate-800 uppercase">Libre</div>
                </div>
              </div>
            </div>
          </section>

          {/* Languages & Research */}
          <div className="grid grid-cols-2 gap-10">
            <section>
              <div className="bg-slate-50 px-3 py-1 mb-3 border-l-4 border-[#aa0024] flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px] text-[#aa0024]">translate</span>
                <h3 className="text-[9px] font-black text-slate-800 uppercase tracking-widest">2. Idiomas</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[8px] font-bold text-slate-500 uppercase">
                  <span>Inglés:</span>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1"><div className="size-2.5 border border-slate-400"></div> B</span>
                    <span className="flex items-center gap-1"><div className="size-2.5 border border-slate-400"></div> I</span>
                    <span className="flex items-center gap-1"><div className="size-2.5 border border-[#aa0024] bg-[#aa0024]"></div> A</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[8px] font-bold text-slate-500 uppercase">
                  <span>Otro:</span>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1"><div className="size-2.5 border border-slate-400"></div> B</span>
                    <span className="flex items-center gap-1"><div className="size-2.5 border border-slate-400"></div> I</span>
                    <span className="flex items-center gap-1"><div className="size-2.5 border border-slate-400"></div> A</span>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="bg-slate-50 px-3 py-1 mb-3 border-l-4 border-[#aa0024] flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px] text-[#aa0024]">biotech</span>
                <h3 className="text-[9px] font-black text-slate-800 uppercase tracking-widest">3. Investigación</h3>
              </div>
              <div className="space-y-2">
                <div className="border-b border-dotted border-slate-300 h-5 text-[9px] font-bold italic text-slate-600 truncate">{resident.research?.[0]?.title || ''}</div>
                <div className="border-b border-dotted border-slate-300 h-5 text-[9px] font-bold italic text-slate-600 truncate"></div>
              </div>
            </section>
          </div>

          {/* Hobbies */}
          <section>
            <div className="bg-slate-50 px-3 py-1 mb-3 border-l-4 border-[#aa0024] flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px] text-[#aa0024]">palette</span>
              <h3 className="text-[9px] font-black text-slate-800 uppercase tracking-widest">4. Hobbies</h3>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['Deportes', 'Música', 'Lectura', 'Tecnología'].map((h, i) => (
                <div key={i} className="flex items-center gap-1 text-[8px] font-bold uppercase text-slate-500">
                  <div className={`size-2.5 border border-slate-400 ${i === 3 ? 'bg-[#aa0024] border-[#aa0024]' : ''}`}></div>
                  {h}
                </div>
              ))}
            </div>
          </section>

          {/* Signature Area */}
          <footer className="pt-10 grid grid-cols-2 gap-20 text-center">
            <div className="space-y-1">
              <div className="border-t border-slate-900 pt-1 mx-auto w-44"></div>
              <p className="text-[9px] font-black uppercase tracking-tight text-slate-800">Firma del Residente</p>
              <div className="size-12 border border-slate-200 mt-2 mx-auto flex items-center justify-center text-[6px] text-slate-200 uppercase font-black">Huella</div>
            </div>
            <div className="space-y-1">
              <div className="size-16 border-2 border-slate-100 flex items-center justify-center text-[6px] text-slate-100 uppercase font-bold mb-1 mx-auto">V°B°</div>
              <div className="border-t border-slate-900 pt-1 mx-auto w-44"></div>
              <p className="text-[9px] font-black uppercase tracking-tight text-slate-800">Sello y Firma Jefe</p>
            </div>
          </footer>

          {/* Page Metadata */}
          <div className="mt-8 pt-2 border-t border-slate-100 flex justify-between text-[6px] text-slate-300 uppercase tracking-widest font-black italic">
            <span>Clinical Curator - Docencia INCN</span>
            <span>Fecha: {new Date().toLocaleDateString()}</span>
            <span>Página 1 de 1</span>
          </div>
        </div>
      </div>

      <style>
        {`
          @media print {
            @page { size: A4; margin: 0; }
            body { margin: 0; padding: 0; background-color: white !important; }
            .no-print { display: none !important; }
            .print-container { 
              border: none !important; 
              box-shadow: none !important; 
              width: 210mm !important;
              height: 297mm !important;
              padding: 15mm 20mm !important;
              margin: 0 !important;
              overflow: hidden !important;
            }
            * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .material-symbols-outlined { font-variation-settings: 'FILL' 1 !important; }
          }
        `}
      </style>
    </div>
  );
};

export default ResidentPrint;
