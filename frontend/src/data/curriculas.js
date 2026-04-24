// data/curriculas.js
export const curriculas = {
  "Neurología": {
    duracion_anios: 3,
    universidades: {
      "UNMSM": [
        { id: "epi", nombre: "Epilepsia", max_meses: 2, anios_permitidos: [1], color: "bg-rose-500 shadow-rose-200" },
        { id: "psiq", nombre: "Psiquiatría", max_meses: 1, anios_permitidos: [1], color: "bg-indigo-500 shadow-indigo-200" },
        { id: "vasc", nombre: "Vascular", max_meses: 3, anios_permitidos: [1, 2], color: "bg-blue-500 shadow-blue-200" },
        { id: "eeg", nombre: "EEG", max_meses: 2, anios_permitidos: [2, 3], color: "bg-emerald-500 shadow-emerald-200" },
        { id: "int", nombre: "Intensivos", max_meses: 3, anios_permitidos: [1, 2, 3], color: "bg-amber-500 shadow-amber-200" },
        { id: "mov", nombre: "Movimientos", max_meses: 2, anios_permitidos: [2, 3], color: "bg-purple-500 shadow-purple-200" },
        { id: "cef", nombre: "Cefalea", max_meses: 1, anios_permitidos: [1, 2], color: "bg-cyan-500 shadow-cyan-200" },
        { id: "sue", nombre: "Sueño", max_meses: 2, anios_permitidos: [1, 3], color: "bg-teal-500 shadow-teal-200" },
        { id: "neu", nombre: "Neuromet.", max_meses: 2, anios_permitidos: [2, 3], color: "bg-orange-500 shadow-orange-200" }
      ],
      "UPCH": [
        { id: "epi", nombre: "Epilepsia", max_meses: 2, anios_permitidos: [1, 2], color: "bg-rose-500 shadow-rose-200" },
        { id: "psiq", nombre: "Psiquiatría", max_meses: 1, anios_permitidos: [1], color: "bg-indigo-500 shadow-indigo-200" },
        { id: "vasc", nombre: "Vascular", max_meses: 3, anios_permitidos: [1, 2], color: "bg-blue-500 shadow-blue-200" }
      ]
    }
  },
  "Neuropediatría": { 
    duracion_anios: 2, 
    universidades: {
       "UNMSM": [
         { id: "np", nombre: "Neuroped. General", max_meses: 12, anios_permitidos: [1, 2], color: "bg-emerald-500 shadow-emerald-200" }
       ]
    } 
  },
  "Neurocirugía": { 
    duracion_anios: 5, 
    universidades: {
       "UNMSM": [
         { id: "nc", nombre: "Neurocirugía Gral.", max_meses: 24, anios_permitidos: [1, 2, 3, 4, 5], color: "bg-rose-500 shadow-rose-200" }
       ]
    } 
  }
};
