import React from 'react';
import ResidentRegistration from './ResidentRegistration';

/**
 * CoordinacionRegistro.jsx
 * Reutiliza el componente ResidentRegistration pero bloqueado a la universidad del coordinador.
 * Esto asegura consistencia en el formulario y cumple con el pre-llenado institucional.
 */
const CoordinacionRegistro = () => {
  // En una versión real, esto vendría del contexto de autenticación del usuario
  const coordinatorUniversity = "UNMSM"; 

  return (
    <ResidentRegistration 
      fixedUniversity={coordinatorUniversity} 
      backPath="/coordinacion/control"
    />
  );
};

export default CoordinacionRegistro;
