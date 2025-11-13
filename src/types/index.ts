export interface QuoteFormData {
  documentType: string
  documentNumber: string
  cellphone: string
  privacyPolicy: boolean
  commercialPolicy: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface ValidationError {
  field: string
  message: string
}
