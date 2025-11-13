/**
 * Formatea un número de documento
 * @param {string} value - Valor a formatear
 * @returns {string} - Número formateado
 */
export const formatDocumentNumber = (value) => {
  return value.replace(/\D/g, "")
}

/**
 * Formatea un número de teléfono
 * @param {string} value - Valor a formatear
 * @returns {string} - Teléfono formateado
 */
export const formatPhoneNumber = (value) => {
  const cleaned = value.replace(/\D/g, "")
  if (cleaned.length <= 3) return cleaned
  if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`
}

/**
 * Capitaliza la primera letra
 * @param {string} str - Texto a capitalizar
 * @returns {string} - Texto capitalizado
 */
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
