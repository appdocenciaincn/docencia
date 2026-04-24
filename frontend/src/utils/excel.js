import * as XLSX from 'xlsx';

/**
 * Genera y descarga una plantilla de Excel para el registro de residentes.
 * Formato vertical: Columna A (Campo), Columna B (Valor/Ejemplo).
 */
export const downloadResidentTemplate = () => {
  const data = [
    ['CAMPO', 'VALOR / EJEMPLO'],
    ['Nombres', 'Juan Román'],
    ['Apellido Paterno', 'Riquelme'],
    ['Apellido Materno', 'Pérez'],
    ['DNI', '12345678'],
    ['Fecha Nacimiento (DD/MM/YYYY)', '24/06/1995'],
    ['Estado Civil (Soltero, Casado, Viudo, Divorciado)', 'Soltero'],
    ['País', 'Perú'],
    ['Departamento', 'Lima'],
    ['Distrito', 'Miraflores'],
    ['Lugar Nacimiento', 'Hosp. Rebagliati'],
    ['Dpto Procedencia', 'Lima'],
    ['Distrito Procedencia', 'Lima'],
    ['Dirección Actual', 'Av. Arequipa 123'],
    ['Referencia', 'Cerca al parque'],
    ['Teléfono Movil', '999888777'],
    ['Correo Institucional', 'j.riquelme@incn.gob.pe'],
    ['Pasatiempos (Separados por comas)', 'Fútbol, Lectura'],
    ['Contacto1 Nombre', 'Maria Pérez'],
    ['Contacto1 Telefono', '999111222'],
    ['Contacto1 Parentesco', 'Madre'],
    ['Universidad Pregrado', 'UNMSM'],
    ['Mes Inicio Pregrado', 'Enero'],
    ['Año Inicio Pregrado', '2014'],
    ['Mes Fin Pregrado', 'Diciembre'],
    ['Año Fin Pregrado', '2021'],
    ['Especialidad (Neurología, Neurocirugía, Neuropediatría)', 'Neurología'],
    ['Universidad Postgrado', 'UNMSM'],
    ['Fecha Ingreso (DD/MM/YYYY)', '01/08/2024'],
    ['Idiomas (Ej. Inglés:Básico, Francés:Nativo)', 'Inglés:Avanzado, Portugués:Básico'],
    ['ORCID', '0000-0001-2345-6789'],
    ['Link Perfil Investigación', 'https://researchgate.net/profile/juan']
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Registro Residente');

  // Ajustar ancho de columnas para mejor visibilidad
  ws['!cols'] = [
    { wch: 45 }, // Columna A (Labels)
    { wch: 50 }, // Columna B (Values)
  ];

  XLSX.writeFile(wb, 'Plantilla_Registro_Residente.xlsx');
};

/**
 * Parsea un valor de fecha de Excel (puede ser string DD/MM/YYYY o número serie)
 * a formato YYYY-MM-DD para inputs HTML.
 */
const formatExcelDate = (val) => {
  if (!val) return '';
  
  // Si ya es un objeto Date
  if (val instanceof Date) {
    return val.toISOString().split('T')[0];
  }

  // Si es un número (formato serie de Excel)
  if (typeof val === 'number') {
    const date = XLSX.SSF.parse_date_code(val);
    return `${date.y}-${String(date.m).padStart(2, '0')}-${String(date.d).padStart(2, '0')}`;
  }

  // Si es un string DD/MM/YYYY o DD-MM-YYYY
  if (typeof val === 'string') {
    const parts = val.split(/[/-]/);
    if (parts.length === 3) {
      const [d, m, y] = parts;
      // Validar si es YYYY-MM-DD (ya correcto) o DD/MM/YYYY
      if (d && d.length === 4) return val; // Ya parece YYYY-MM-DD
      return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
  }

  return val;
};

/**
 * Parsea un archivo Excel y devuelve un objeto estructurado para el formulario.
 * Soporta formato vertical (A: Campo, B: Valor).
 */
export const parseResidentExcel = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        
        // Obtenemos los datos como un arreglo de arreglos (vaciado vertical)
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
        
        // Crear un mapa de clave -> valor para facilitar el acceso
        const rowMap = {};
        jsonData.forEach(row => {
          if (row && row[0]) {
            rowMap[String(row[0]).trim()] = row[1];
          }
        });

        if (Object.keys(rowMap).length === 0) {
          reject('El archivo está vacío o tiene un formato incorrecto');
          return;
        }

        // Mapeo de labels de Excel (Col A) a campos de estado
        const mapped = {
          personal: {
            names: rowMap['Nombres'] || '',
            paternalLastname: rowMap['Apellido Paterno'] || '',
            maternalLastname: rowMap['Apellido Materno'] || '',
            dni: rowMap['DNI'] || '',
            birthDate: formatExcelDate(rowMap['Fecha Nacimiento (DD/MM/YYYY)']),
            maritalStatus: mapMaritalStatus(rowMap['Estado Civil (Soltero, Casado, Viudo, Divorciado)']),
            country: rowMap['País'] || 'Perú',
            department: rowMap['Departamento'] || '',
            district: rowMap['Distrito'] || '',
            birthPlace: rowMap['Lugar Nacimiento'] || '',
            originDept: rowMap['Dpto Procedencia'] || '',
            originDist: rowMap['Distrito Procedencia'] || '',
            address: rowMap['Dirección Actual'] || '',
            reference: rowMap['Referencia'] || '',
            phone: rowMap['Teléfono Movil'] || '',
            email: rowMap['Correo Institucional'] || '',
            hobbies: String(rowMap['Pasatiempos (Separados por comas)'] || '').split(',').map(s => s.trim()).filter(Boolean),
            contacts: [
              {
                name: rowMap['Contacto1 Nombre'] || '',
                phone: rowMap['Contacto1 Telefono'] || '',
                relationship: rowMap['Contacto1 Parentesco'] || ''
              }
            ]
          },
          academic: {
            undergradUniversity: rowMap['Universidad Pregrado'] || '',
            undergradStartMonth: rowMap['Mes Inicio Pregrado'] || 'Enero',
            undergradStartYear: rowMap['Año Inicio Pregrado'] || '',
            undergradEndMonth: rowMap['Mes Fin Pregrado'] || 'Diciembre',
            undergradEndYear: rowMap['Año Fin Pregrado'] || '',
            specialty: rowMap['Especialidad (Neurología, Neurocirugía, Neuropediatría)'] || '',
            postgradUniversity: rowMap['Universidad Postgrado'] || '',
            entranceDate: formatExcelDate(rowMap['Fecha Ingreso (DD/MM/YYYY)']),
            languages: String(rowMap['Idiomas (Ej. Inglés:Básico, Francés:Nativo)'] || '').split(',').map(s => {
              const [name, level] = s.split(':').map(p => p.trim());
              return { name, level: level || 'Básico' };
            }).filter(lang => lang.name),
            orcid: rowMap['ORCID'] || '',
            researchProfile: rowMap['Link Perfil Investigación'] || ''
          }
        };

        resolve(mapped);
      } catch (err) {
        console.error(err);
        reject('Error al procesar el archivo Excel. Asegúrese de usar la plantilla oficial.');
      }
    };
    reader.onerror = () => reject('Error al leer el archivo');
    reader.readAsArrayBuffer(file);
  });
};

const mapMaritalStatus = (val) => {
  if (!val) return 'S';
  const v = val.toLowerCase();
  if (v.includes('solter')) return 'S';
  if (v.includes('casad')) return 'C';
  if (v.includes('viud')) return 'V';
  if (v.includes('divorci')) return 'D';
  return 'S';
};
