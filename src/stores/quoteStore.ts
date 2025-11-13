import { defineStore } from "pinia"
import { ref } from "vue"
import type { QuoteFormData, ValidationError } from "@/types"

export const useQuoteStore = defineStore("quote", () => {
  const formData = ref<QuoteFormData>({
    documentType: "DNI",
    documentNumber: "",
    cellphone: "",
    privacyPolicy: false,
    commercialPolicy: false,
  })

  const errors = ref<ValidationError[]>([])
  const loading = ref(false)
  const submitted = ref(false)

  const userData = ref({
    name: "",
    lastName: "",
    birthDay: "",
    documentNumber: "",
    cellphone: "",
  })

  const validateForm = (): boolean => {
    errors.value = []

    if (!formData.value.documentNumber.trim()) {
      errors.value.push({
        field: "documentNumber",
        message: "El número de documento es requerido",
      })
    }

    if (!formData.value.cellphone.trim()) {
      errors.value.push({
        field: "cellphone",
        message: "El número celular es requerido",
      })
    }

    if (!/^\d{10}$/.test(formData.value.cellphone)) {
      errors.value.push({
        field: "cellphone",
        message: "El celular debe tener 10 dígitos",
      })
    }

    if (!formData.value.privacyPolicy) {
      errors.value.push({
        field: "privacyPolicy",
        message: "Debe aceptar la política de privacidad",
      })
    }

    return errors.value.length === 0
  }

  const resetForm = () => {
    formData.value = {
      documentType: "DNI",
      documentNumber: "",
      cellphone: "",
      privacyPolicy: false,
      commercialPolicy: false,
    }
    errors.value = []
    submitted.value = false
  }

  const updateFormData = (updates: Partial<QuoteFormData>) => {
    formData.value = { ...formData.value, ...updates }
  }

  const setUserData = (data) => {
    userData.value = { ...userData.value, ...data }
  }

  const getUserData = () => {
    return userData.value
  }

  return {
    formData,
    errors,
    loading,
    submitted,
    userData,
    validateForm,
    resetForm,
    updateFormData,
    setUserData,
    getUserData,
  }
})
