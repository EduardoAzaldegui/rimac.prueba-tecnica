import axios from "axios"

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001/api"

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

/**
 * Servicio para obtener una cotización de seguro
 * @param {Object} data - Datos del formulario
 * @returns {Promise} - Respuesta de la API
 */
export const requestQuote = async (data) => {
  try {
    const response = await apiClient.post("/quotes", data)
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error al solicitar cotización")
  }
}

/**
 * Servicio para validar documento
 * @param {string} documentType - Tipo de documento (DNI, Pasaporte, etc)
 * @param {string} documentNumber - Número de documento
 * @returns {Promise} - Resultado de validación
 */
export const validateDocument = async (documentType, documentNumber) => {
  try {
    const response = await apiClient.post("/validate/document", {
      type: documentType,
      number: documentNumber,
    })
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error validando documento")
  }
}

export default apiClient
