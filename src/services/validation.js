export const validateForm = (formData) => {
  const errors = {}


  if (!formData.documentNumber.trim()) {
    errors.documentNumber = "El número de documento es requerido"
  } else if (!/^\d+$/.test(formData.documentNumber)) {
    errors.documentNumber = "Solo se permiten números"
  } else if (formData.documentNumber.length < 6) {
    errors.documentNumber = "El documento debe tener al menos 6 dígitos"
  }

  
  if (!formData.phone.trim()) {
    errors.phone = "El celular es requerido"
  } else if (!/^\d+$/.test(formData.phone)) {
    errors.phone = "Solo se permiten números"
  } else if (formData.phone.length < 7) {
    errors.phone = "El celular debe tener al menos 7 dígitos"
  }

  
  if (!formData.privacyPolicy) {
    errors.privacyPolicy = "Debes aceptar la política de privacidad"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
