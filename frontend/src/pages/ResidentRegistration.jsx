import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { downloadResidentTemplate, parseResidentExcel } from '../utils/excel';

const ResidentRegistration = ({ fixedUniversity = null, backPath = '/residentes' }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState('personal');
  const [importedData, setImportedData] = React.useState(null);
  const fileInputRef = React.useRef(null);

  // Funciones de navegación de pasos/tabs
  const nextTab = (next) => setActiveTab(next);
  const prevTab = (prev) => setActiveTab(prev);

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
      const data = await parseResidentExcel(file);
      setImportedData(data);
      // Opcional: Feedback visual de éxito
    } catch (err) {
      alert(err);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-950 transition-all duration-300 overflow-hidden">
        
        {/* Header institucional desplazado arriba de los tabs */}
        <header className="bg-slate-50 dark:bg-slate-950 px-8 pt-8 pb-4 w-full transition-colors shrink-0">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => navigate(backPath)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-slate-50 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Atrás
              </button>

              <div>
                <h1 className="text-3xl font-black tracking-tight text-primary leading-tight">
                  Nuevo Registro de Residente
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={downloadResidentTemplate}
                className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                Plantilla Excel
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary/90 shadow-lg shadow-primary/20 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">upload_file</span>
                Importar Datos
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImport} 
                accept=".xlsx, .xls" 
                className="hidden" 
              />
            </div>
          </div>
        </header>

        {/* Subheader: Tabs de navegación específicos del formulario */}
        <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex justify-center gap-8 px-8 pt-4 w-full transition-colors shrink-0">
          {[
            { id: 'personal', label: 'Información Personal' },
            { id: 'academic', label: 'Datos Académicos' },
            { id: 'access',   label: 'Acceso al Sistema' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                uppercase text-[11px] font-black tracking-widest pb-3 transition-all duration-300
                ${activeTab === tab.id 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-slate-400 hover:text-primary'}
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Contenedor principal scrollable */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10 text-slate-900">
          <div className="max-w-5xl mx-auto">
            {activeTab === 'personal' && (
              <PersonalInfoStep 
                onNext={() => nextTab('academic')} 
                onCancel={() => navigate(backPath)} 
                prefillData={importedData?.personal}
              />
            )}
            {activeTab === 'academic' && (
              <AcademicDataStep 
                onNext={() => nextTab('access')} 
                onBack={() => prevTab('personal')} 
                prefillData={importedData?.academic}
                fixedUniversity={fixedUniversity}
              />
            )}
            {activeTab === 'access' && (
              <SystemAccessStep 
                onBack={() => prevTab('academic')} 
                onFinish={() => navigate(backPath)} 
              />
            )}
          </div>
        </main>

        {/* Feedback de guardado eliminado según solicitud */}
      </div>
    </Layout>
  );
};

/** SECCIÓN 1: Información Personal */
const PersonalInfoStep = ({ onNext, onCancel, prefillData }) => {
  const [names, setNames] = React.useState('');
  const [paternalLastname, setPaternalLastname] = React.useState('');
  const [maternalLastname, setMaternalLastname] = React.useState('');
  const [birthDate, setBirthDate] = React.useState('');
  const [age, setAge] = React.useState({ years: 0, months: 0 });
  const [maritalStatus, setMaritalStatus] = React.useState('S');
  const [country, setCountry] = React.useState('Perú');
  const [department, setDepartment] = React.useState('');
  const [district, setDistrict] = React.useState('');
  const [birthPlace, setBirthPlace] = React.useState('');
  const [originDept, setOriginDept] = React.useState('');
  const [originDist, setOriginDist] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [reference, setReference] = React.useState('');
  const [dni, setDni] = React.useState('');
  const [mobile, setMobile] = React.useState('');
  const [email, setEmail] = React.useState('');

  const [contacts, setContacts] = React.useState([
    { id: 1, name: '', phone: '', relationship: '' }
  ]);

  const [hobbies, setHobbies] = React.useState([
    { id: 1, name: '' }
  ]);

  // Sincronizar datos importados
  React.useEffect(() => {
    if (prefillData) {
      setNames(prefillData.names || '');
      setPaternalLastname(prefillData.paternalLastname || '');
      setMaternalLastname(prefillData.maternalLastname || '');
      setMaritalStatus(prefillData.maritalStatus || 'S');
      setCountry(prefillData.country || 'Perú');
      setDepartment(prefillData.department || '');
      setDistrict(prefillData.district || '');
      setBirthPlace(prefillData.birthPlace || '');
      setOriginDept(prefillData.originDept || '');
      setOriginDist(prefillData.originDist || '');
      setAddress(prefillData.address || '');
      setReference(prefillData.reference || '');
      setDni(prefillData.dni || '');
      setMobile(prefillData.phone || '');
      setEmail(prefillData.email || '');

      if (prefillData.birthDate) {
        setBirthDate(prefillData.birthDate);
        calculateAge(prefillData.birthDate);
      }
      if (prefillData.contacts?.length > 0) {
        setContacts(prefillData.contacts.map((c, i) => ({ ...c, id: i + 1 })));
      }
      if (prefillData.hobbies?.length > 0) {
        setHobbies(prefillData.hobbies.map((h, i) => ({ id: i + 1, name: h })));
      }
    }
  }, [prefillData]);

  // Cálculo de edad en años y meses
  const calculateAge = (date) => {
    const today = new Date();
    const birth = new Date(date);
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    if (months < 0 || (months === 0 && today.getDate() < birth.getDate())) {
      years--;
      months = 12 + months;
    }
    if (today.getDate() < birth.getDate()) {
      months--;
    }
    setAge({ years, months });
  };

  const handleBirthDateChange = (e) => {
    const date = e.target.value;
    setBirthDate(date);
    if (!date) {
      setAge({ years: 0, months: 0 });
      return;
    }
    calculateAge(date);
  };

  const addContact = () => {
    setContacts([...contacts, { id: Date.now(), name: '', phone: '', relationship: '' }]);
  };

  const removeContact = (id) => {
    if (contacts.length > 1) {
      setContacts(contacts.filter(c => c.id !== id));
    }
  };

  const updateContact = (id, field, value) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const addHobby = () => {
    setHobbies([...hobbies, { id: Date.now(), name: '' }]);
  };

  const removeHobby = (id) => {
    if (hobbies.length > 1) {
      setHobbies(hobbies.filter(h => h.id !== id));
    }
  };

  const updateHobby = (id, value) => {
    setHobbies(hobbies.map(h => h.id === id ? { ...h, name: value } : h));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      {/* Columna Izquierda: Listas dinámicas y Foto */}
      <div className="md:col-span-4 space-y-6">
        {/* Fotografía */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 flex flex-col items-center text-center border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="relative group cursor-pointer mb-6">
            <div className="w-40 h-40 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 overflow-hidden group-hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-4xl text-slate-400 group-hover:text-primary">add_a_photo</span>
            </div>
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-full flex items-center justify-center">
              <span className="text-primary font-black text-xs uppercase tracking-widest">Cargar Foto</span>
            </div>
          </div>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Fotografía de Identificación</h3>
          <p className="text-xs text-slate-500 leading-relaxed px-4">Formato JPG/PNG. Máximo 5MB. Fondo neutro.</p>
        </div>

        {/* Familiares */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Familiares de Contactos</h3>
            <button 
              type="button" 
              onClick={addContact}
              className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-all transform active:scale-95 shadow-md shadow-primary/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          
          <div className="space-y-6 mt-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar pt-2">
            {contacts.map((contact, index) => (
              <div key={contact.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 relative group animate-in slide-in-from-top-2 duration-300">
                {contacts.length > 1 && (
                  <button 
                    type="button"
                    onClick={() => removeContact(contact.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-red-500 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <span className="material-symbols-outlined text-[10px]">close</span>
                  </button>
                )}
                <div className="space-y-3">
                  <div className="group">
                    <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">Nombre Completo</label>
                    <input 
                      type="text" 
                      placeholder="Ej. María Mendoza"
                      value={contact.name}
                      onChange={(e) => updateContact(contact.id, 'name', e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-1 px-4 text-xs font-bold text-slate-800 dark:text-white transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="group">
                      <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">Teléfono</label>
                      <input 
                        type="tel" 
                        placeholder="900000000"
                        value={contact.phone}
                        onChange={(e) => updateContact(contact.id, 'phone', e.target.value)}
                        className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-1 px-4 text-xs font-bold text-slate-800 dark:text-white transition-all"
                      />
                    </div>
                    <div className="group">
                      <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">Parentesco</label>
                      <input 
                        type="text" 
                        placeholder="Ej. Madre"
                        value={contact.relationship}
                        onChange={(e) => updateContact(contact.id, 'relationship', e.target.value)}
                        className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-1 px-4 text-xs font-bold text-slate-800 dark:text-white transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pasatiempos */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Pasatiempos (Hobbies)</h3>
            <button 
              type="button" 
              onClick={addHobby}
              className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-all transform active:scale-95 shadow-md shadow-primary/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          
          <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
            {hobbies.map((hobby) => (
              <div key={hobby.id} className="relative group animate-in slide-in-from-left-2 duration-300">
                <input 
                  type="text" 
                  placeholder="Ej. Lectura, Ciclismo..."
                  value={hobby.name}
                  onChange={(e) => updateHobby(hobby.id, e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border-0 border-b border-slate-200 dark:border-slate-700 py-2 px-4 pr-10 text-xs font-bold text-slate-800 dark:text-white rounded-lg focus:border-primary focus:ring-0 transition-all"
                />
                {hobbies.length > 1 && (
                  <button 
                    type="button"
                    onClick={() => removeHobby(hobby.id)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Verificación */}
        <div className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-6 border-l-4 border-primary">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-primary">verified_user</span>
            <div>
              <span className="block text-[10px] font-black uppercase tracking-tighter text-primary mb-1">Verificación Institucional</span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">Los datos serán contrastados con la base de datos nacional de salud (RENS). </p>
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha: Formulario Extendido */}
      <div className="md:col-span-8 space-y-8">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">person</span>
            <h2 className="text-xl font-black text-slate-800 dark:text-white">Datos Biográficos</h2>
          </div>
          
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
            {/* Nombres y Apellidos */}
            {/* Nombres y Apellidos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Nombres</label>
                <input 
                  type="text" 
                  placeholder="Ej. Carlos Eduardo" 
                  value={names}
                  onChange={(e) => setNames(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700" 
                />
              </div>
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Ap. Paterno</label>
                <input 
                  type="text" 
                  placeholder="Ej. Mendoza" 
                  value={paternalLastname}
                  onChange={(e) => setPaternalLastname(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700" 
                />
              </div>
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Ap. Materno</label>
                <input 
                  type="text" 
                  placeholder="Ej. Rivera" 
                  value={maternalLastname}
                  onChange={(e) => setMaternalLastname(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700" 
                />
              </div>
            </div>

            {/* Nacimiento y Edad */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="group md:col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Fecha de Nacimiento</label>
                <input type="date" value={birthDate} onChange={handleBirthDateChange} className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer" />
              </div>
              <div className="group md:col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Edad Calculada</label>
                <div className="py-3 px-6 text-slate-800 dark:text-white font-black text-sm whitespace-nowrap">
                  {birthDate ? `${age.years} años, ${age.months} m.` : '---'}
                </div>
              </div>
              <div className="group md:col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Estado Civil</label>
                <select 
                  value={maritalStatus}
                  onChange={(e) => setMaritalStatus(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer"
                >
                  <option value="S">Soltero(a)</option>
                  <option value="C">Casado(a)</option>
                  <option value="V">Viudo(a)</option>
                  <option value="D">Divorciado(a)</option>
                </select>
              </div>
            </div>

            {/* Lugar de Nacimiento */}
            <div className="pt-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-6 ml-4">Origen y Ubicación</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">País</label>
                  <input 
                    type="text" 
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Departamento</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Lima" 
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Distrito</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Miraflores" 
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
              </div>
              <div className="group mt-6">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Lugar específico de nacimiento</label>
                <input 
                  type="text" 
                  placeholder="Ej. Hospital Almenara" 
                  value={birthPlace}
                  onChange={(e) => setBirthPlace(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                />
              </div>
            </div>

            {/* Procedencia y Ubicación Actual */}
            <div className="pt-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-6 ml-4">Procedencia y Ubicación</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Dpto. Procedencia</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Junín" 
                    value={originDept}
                    onChange={(e) => setOriginDept(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Distrito Procedencia</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Huancayo" 
                    value={originDist}
                    onChange={(e) => setOriginDist(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
              </div>
              <div className="group mt-6">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Dirección Actual</label>
                <input 
                  type="text" 
                  placeholder="Av. Los Fresnos 123, Urb..." 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                />
              </div>
              <div className="group mt-6">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Referencia</label>
                <input 
                  type="text" 
                  placeholder="Frente al parque o local comercial..." 
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                />
              </div>
            </div>

            {/* Contacto */}
            <div className="pt-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-6 ml-4">Contacto</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">DNI / Pasaporte</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 material-symbols-outlined text-slate-300 text-sm">badge</span>
                    <input 
                      type="text" 
                      placeholder="00000000" 
                      value={dni}
                      onChange={(e) => setDni(e.target.value)}
                      className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 pl-14 pr-4 text-slate-800 dark:text-white font-bold" 
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Teléfono Movil</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 material-symbols-outlined text-slate-300 text-sm">call</span>
                    <input 
                      type="tel" 
                      placeholder="+51 900 000 000" 
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 pl-14 pr-4 text-slate-800 dark:text-white font-bold" 
                    />
                  </div>
                </div>
              </div>
              <div className="group mt-6">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-primary transition-colors ml-6">Correo Institucional</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 material-symbols-outlined text-slate-300 text-sm">alternate_email</span>
                  <input 
                    type="email" 
                    placeholder="c.mendoza@incn.gob.pe" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 pl-14 pr-4 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
              </div>
            </div>

            {/* Navegación */}
            <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-50 dark:border-slate-800">
              <button 
                type="button" 
                onClick={onCancel}
                className="text-xs font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-colors py-2 px-4 cursor-pointer"
              >
                Cancelar Registro
              </button>
              <button 
                type="submit" 
                className="w-full md:w-auto bg-primary text-white px-10 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.15em] shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                Siguiente Paso
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const SPECIALTY_DURATIONS = {
  'Neurología': 3,
  'Neurocirugía': 5,
  'Neuropediatría': 2
};

/** SECCIÓN 2: Datos Académicos */
const AcademicDataStep = ({ onNext, onBack, prefillData, fixedUniversity = null }) => {
  const [undergradUniversity, setUndergradUniversity] = React.useState('');
  const [undergradStartMonth, setUndergradStartMonth] = React.useState('Enero');
  const [undergradStartYear, setUndergradStartYear] = React.useState('');
  const [undergradEndMonth, setUndergradEndMonth] = React.useState('Diciembre');
  const [undergradEndYear, setUndergradEndYear] = React.useState('');
  
  const [languages, setLanguages] = React.useState([
    { id: 1, name: '', level: 'Básico' }
  ]);
  const [entranceDate, setEntranceDate] = React.useState('');
  const [graduationDate, setGraduationDate] = React.useState('');
  const [selectedSpecialty, setSelectedSpecialty] = React.useState('');
  const [postgradUniversity, setPostgradUniversity] = React.useState('');
  const [orcid, setOrcid] = React.useState('');
  const [researchProfile, setResearchProfile] = React.useState('');

  const [timeElapsed, setTimeElapsed] = React.useState({ years: 0, months: 0, days: 0 });
  const [residencyYear, setResidencyYear] = React.useState('R1');
  const [totalYears, setTotalYears] = React.useState(5);

  // Sincronizar datos importados
  React.useEffect(() => {
    if (prefillData) {
      setUndergradUniversity(prefillData.undergradUniversity || '');
      setUndergradStartMonth(prefillData.undergradStartMonth || 'Enero');
      setUndergradStartYear(prefillData.undergradStartYear || '');
      setUndergradEndMonth(prefillData.undergradEndMonth || 'Diciembre');
      setUndergradEndYear(prefillData.undergradEndYear || '');
      setPostgradUniversity(prefillData.postgradUniversity || '');
      setOrcid(prefillData.orcid || '');
      setResearchProfile(prefillData.researchProfile || '');

      if (prefillData.languages?.length > 0) {
        setLanguages(prefillData.languages.map((l, i) => ({ ...l, id: i + 1 })));
      }

      if (prefillData.specialty) {
        setSelectedSpecialty(prefillData.specialty);
      }

      if (prefillData.entranceDate) {
        setEntranceDate(prefillData.entranceDate);
        // Si hay especialidad y fecha de ingreso, calcular egreso automático
        if (prefillData.specialty) {
          updateAutoGraduation(prefillData.entranceDate, prefillData.specialty);
        } else {
          calculateResidencyLogic(prefillData.entranceDate, graduationDate);
        }
      }
    }
  }, [prefillData]);

  const addLanguage = () => {
    setLanguages([...languages, { id: Date.now(), name: '', level: 'Básico' }]);
  };

  const removeLanguage = (id) => {
    if (languages.length > 1) {
      setLanguages(languages.filter(l => l.id !== id));
    }
  };

  const updateLanguage = (id, field, value) => {
    setLanguages(languages.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  const calculateResidencyLogic = (entrance, graduation) => {
    if (!entrance) return;

    const start = new Date(entrance);
    const now = new Date();
    
    // Cálculo de tiempo transcurrido
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += lastMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    setTimeElapsed({ years, months, days });

    // Cálculo de duración total del programa
    if (graduation) {
      const end = new Date(graduation);
      const total = end.getFullYear() - start.getFullYear();
      const validTotal = Math.max(1, Math.min(5, total));
      setTotalYears(validTotal);
      
      // Auto-selección limitada por el total del programa
      const calculatedR = Math.min(years + 1, validTotal);
      setResidencyYear(`R${calculatedR}`);
    } else {
      setResidencyYear(`R${Math.min(years + 1, 5)}`);
    }
  };

  const updateAutoGraduation = (entrance, specialty) => {
    if (!entrance || !specialty) return;
    const duration = SPECIALTY_DURATIONS[specialty];
    if (!duration) return;

    // Convertir a fecha local evitando desfase UTC
    const [y, m, d] = entrance.split('-').map(Number);
    const start = new Date(y, m - 1, d);
    
    const end = new Date(start);
    end.setFullYear(start.getFullYear() + duration);
    // Ajuste al último día del mes anterior al aniversario (ej. 01/08/2024 -> 31/07/2027)
    end.setDate(0);
    
    const year = end.getFullYear();
    const month = String(end.getMonth() + 1).padStart(2, '0');
    const day = String(end.getDate()).padStart(2, '0');
    const formatted = `${year}-${month}-${day}`;
    
    setGraduationDate(formatted);
    calculateResidencyLogic(entrance, formatted);
  };

  const handleEntranceDateChange = (e) => {
    const val = e.target.value;
    setEntranceDate(val);
    if (selectedSpecialty) {
      updateAutoGraduation(val, selectedSpecialty);
    } else {
      calculateResidencyLogic(val, graduationDate);
    }
  };

  const handleGraduationDateChange = (e) => {
    const val = e.target.value;
    setGraduationDate(val);
    calculateResidencyLogic(entranceDate, val);
  };

  const handleSpecialtyChange = (e) => {
    const val = e.target.value;
    setSelectedSpecialty(val);
    if (entranceDate) {
      updateAutoGraduation(entranceDate, val);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      {/* Columna Izquierda: Idiomas e Investigación */}
      <div className="lg:col-span-4 space-y-6">
        {/* Idiomas */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Idiomas</h3>
            <button 
              type="button" 
              onClick={addLanguage}
              className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-all transform active:scale-95 shadow-md shadow-primary/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {languages.map((lang, index) => (
              <div key={lang.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 relative group animate-in slide-in-from-top-2 duration-300">
                {languages.length > 1 && (
                  <button 
                    type="button"
                    onClick={() => removeLanguage(lang.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-red-500 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer hover:bg-red-50"
                  >
                    <span className="material-symbols-outlined text-[10px]">close</span>
                  </button>
                )}
                <div className="space-y-3">
                  <div className="group">
                    <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">Idioma</label>
                    <input 
                      type="text" 
                      placeholder="Ej. Inglés"
                      value={lang.name}
                      onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-1 px-4 text-xs font-bold text-slate-800 dark:text-white transition-all font-mono"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">Nivel</label>
                    <select 
                      value={lang.level}
                      onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-1 px-4 text-xs font-bold text-slate-800 dark:text-white transition-all cursor-pointer"
                    >
                      <option>Básico</option>
                      <option>Intermedio</option>
                      <option>Avanzado</option>
                      <option>Nativo</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investigación */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Perfil de Investigación</h3>
          <div className="space-y-4">
            <div className="group">
              <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">ORCID ID</label>
              <div className="relative">
                <span className="absolute left-0 top-3 material-symbols-outlined text-slate-300 text-sm">fingerprint</span>
                <input 
                  type="text" 
                  placeholder="0000-0000-0000-0000"
                  value={orcid}
                  onChange={(e) => setOrcid(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-3 pl-7 pr-4 text-xs font-bold text-slate-800 dark:text-white transition-all font-mono"
                />
              </div>
            </div>
            <div className="group">
              <label className="block text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1 ml-4">Bio / ResearchGate / CVLAC</label>
              <div className="relative">
                <span className="absolute left-0 top-3 material-symbols-outlined text-slate-300 text-sm">link</span>
                <input 
                  type="url" 
                  placeholder="https://researchgate.net/profile/..."
                  value={researchProfile}
                  onChange={(e) => setResearchProfile(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-0 py-3 pl-7 pr-4 text-xs font-bold text-slate-800 dark:text-white transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha: Formulario Bento */}
      <div className="lg:col-span-8 space-y-8">
        {/* Sección Pregrado */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">school</span>
            <h2 className="text-xl font-black text-slate-800 dark:text-white">Formación de Pregrado</h2>
          </div>
          <div className="space-y-8">
            <div className="group">
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Universidad de Pregrado</label>
              <input 
                type="text" 
                placeholder="Ej. Universidad Nacional Mayor de San Marcos" 
                value={undergradUniversity}
                onChange={(e) => setUndergradUniversity(e.target.value)}
                className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Mes Inicio</label>
                  <select 
                    value={undergradStartMonth}
                    onChange={(e) => setUndergradStartMonth(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer"
                  >
                    {['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'].map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Año Inicio</label>
                  <input 
                    type="number" 
                    placeholder="2015" 
                    value={undergradStartYear}
                    onChange={(e) => setUndergradStartYear(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Mes Fin</label>
                  <select 
                    value={undergradEndMonth}
                    onChange={(e) => setUndergradEndMonth(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer"
                  >
                    {['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'].map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Año Fin</label>
                  <input 
                    type="number" 
                    placeholder="2022" 
                    value={undergradEndYear}
                    onChange={(e) => setUndergradEndYear(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold" 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección Especialidad */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">workspace_premium</span>
            <h2 className="text-xl font-black text-slate-800 dark:text-white">Especialidad / Posgrado</h2>
          </div>
          <div className="space-y-8">
            {/* Año de Residencia (Automatizado) */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4 px-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">Año de Residencia Actual</label>
                {entranceDate && (
                  <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full animate-in zoom-in duration-300">
                    <span className="material-symbols-outlined text-primary text-[10px]">timer</span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">
                      {timeElapsed.years > 0 ? `${timeElapsed.years} año${timeElapsed.years > 1 ? 's' : ''}, ` : ''}
                      {timeElapsed.months} mes{timeElapsed.months !== 1 ? 'es' : ''} y {timeElapsed.days} día{timeElapsed.days !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                {['R1', 'R2', 'R3', 'R4', 'R5'].slice(0, totalYears).map((r) => (
                  <label key={r} className="flex-1 min-w-[80px] relative pointer-events-none group">
                    <input 
                      type="radio" 
                      name="residencia" 
                      className="peer absolute opacity-0" 
                      checked={residencyYear === r}
                      readOnly
                    />
                    <div className="h-16 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-100/50 dark:bg-slate-800 peer-checked:bg-primary peer-checked:border-primary peer-checked:text-white transition-all duration-300">
                      <span className="text-lg font-black">{r}</span>
                    </div>
                  </label>
                ))}
              </div>
              <p className="mt-3 text-[9px] text-slate-400 italic ml-2">* El año de residencia se calcula automáticamente según la fecha de ingreso y egreso.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Especialidad / Subespecialidad</label>
                <select 
                  value={selectedSpecialty}
                  onChange={handleSpecialtyChange}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer"
                >
                  <option value="" disabled>Seleccionar Especialidad</option>
                  <option value="Neurología">Neurología</option>
                  <option value="Neurocirugía">Neurocirugía</option>
                  <option value="Neuropediatría">Neuropediatría (Subespecialidad)</option>
                </select>
              </div>
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Universidad</label>
                <input 
                  type="text" 
                  placeholder="Ej. UNMSM" 
                  value={fixedUniversity || postgradUniversity}
                  onChange={(e) => !fixedUniversity && setPostgradUniversity(e.target.value)}
                  readOnly={!!fixedUniversity}
                  className={`w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 transition-all py-3 px-6 font-bold ${fixedUniversity ? 'text-primary cursor-not-allowed uppercase tracking-widest' : 'text-slate-800 dark:text-white'}`} 
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Fecha de Ingreso</label>
                <input 
                  type="date" 
                  value={entranceDate}
                  onChange={handleEntranceDateChange}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer" 
                />
              </div>
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-6">Fecha Egreso</label>
                <input 
                  type="date" 
                  value={graduationDate}
                  onChange={handleGraduationDateChange}
                  className="w-full bg-transparent border-0 border-b-2 border-slate-100 dark:border-slate-800 focus:border-primary focus:ring-0 transition-all py-3 px-6 text-slate-800 dark:text-white font-bold cursor-pointer" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex justify-between items-center pt-8 border-t border-slate-100 dark:border-slate-800">
          <button onClick={onBack} className="text-xs font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-colors py-2 px-4 flex items-center gap-2 cursor-pointer">
            <span className="material-symbols-outlined text-sm">arrow_back</span> Regresar
          </button>
          <button onClick={onNext} className="bg-primary text-white px-10 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.15em] shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-3 cursor-pointer">
            Siguiente Paso
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/** SECCIÓN 3: Acceso al Sistema */
const SystemAccessStep = ({ onBack, onFinish }) => (
  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      {/* Columna Izquierda: Credenciales */}
      <div className="md:col-span-8 bg-white dark:bg-slate-900 rounded-2xl p-10 border-l-4 border-primary shadow-sm">
        <div className="flex items-center gap-3 mb-10">
          <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">shield</span>
          <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">Seguridad y Credenciales</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Username sugerido</label>
            <div className="relative">
              <input readOnly value="r.gonzalez.2024" className="w-full bg-slate-50 dark:bg-slate-800 border-none px-4 py-4 rounded-xl text-slate-500 font-bold" />
              <span className="material-symbols-outlined absolute right-4 top-4 text-primary text-base">verified_user</span>
            </div>
            <p className="text-[10px] text-slate-400 italic">Estandarizado según el reglamento INCN.</p>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contraseña Temporal</label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input readOnly value="INCN#7829-XQ" className="w-full bg-slate-50 dark:bg-slate-800 border-none px-4 py-4 rounded-xl text-slate-800 dark:text-white font-mono text-sm tracking-widest" />
              </div>
              <button className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl text-primary hover:bg-primary/10 transition-colors shadow-sm">
                <span className="material-symbols-outlined">content_copy</span>
              </button>
            </div>
            <p className="text-[10px] text-slate-400 italic">Deberá cambiarse en el primer inicio de sesión.</p>
          </div>
        </div>
      </div>

      {/* Columna Derecha: Badge de Rol */}
      <div className="md:col-span-4 bg-gradient-to-br from-primary to-red-900 rounded-3xl p-10 flex flex-col justify-between text-white shadow-2xl shadow-primary/20 overflow-hidden relative">
        <div className="relative z-10">
          <span className="material-symbols-outlined mb-6 block text-4xl opacity-50" style={{ fontVariationSettings: "'FILL' 1" }}>person_check</span>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">Privilegios de Acceso</h3>
          <p className="text-3xl font-black leading-tight italic">Médico<br/>Residente<br/>R1</p>
        </div>
        <div className="mt-10 relative z-10 flex flex-wrap gap-2">
          <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest">Consulta</span>
          <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest">Matriz</span>
        </div>
        <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Sección Finalización */}
      <div className="md:col-span-12 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center border border-emerald-100 dark:border-emerald-900/30">
        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center text-emerald-600">
          <span className="material-symbols-outlined text-4xl">inventory</span>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-lg font-black text-slate-800 dark:text-white">Verificación de Auditoría</h3>
          <p className="text-sm text-slate-500 font-medium">Todos los pasos han sido validados. El residente tendrá acceso inmediato tras finalizar. </p>
        </div>
        <div className="flex gap-4 items-center">
          <button onClick={onBack} className="text-xs font-black text-slate-400 hover:text-primary uppercase tracking-widest px-4 py-2 transition-colors">Atrás</button>
          <button onClick={onFinish} className="bg-primary text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/30 hover:bg-primary/95 hover:scale-[1.02] transition-all">
            Finalizar Registro
          </button>
        </div>
      </div>
    </div>

    <footer className="mt-12 text-center">
      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] opacity-40">Instituto Nacional de Ciencias Neurológicas © 2024</p>
    </footer>
  </div>
);

export default ResidentRegistration;
