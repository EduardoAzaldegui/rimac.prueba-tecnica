"use client"

import { useState } from "react"
import { Input, Select, Checkbox, Button } from "antd"
import BadgeTag from "@/components/badge/BadgeTag"
import { validateForm } from "@/services/validation"
import "./QuoteForm.scss"

const QuoteForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    documentType: "DNI",
    documentNumber: "",
    phone: "",
    privacyPolicy: false,
    commercialPolicy: false,
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleDocumentTypeChange = (value) => {
    setFormData({ ...formData, documentType: value })
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target
    setFormData({ ...formData, [name]: checked })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validation = validateForm(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      console.log("Form submitted:", formData)
      onSubmit && onSubmit(formData)
      setFormData({
        documentType: "DNI",
        documentNumber: "",
        phone: "",
        privacyPolicy: false,
        commercialPolicy: false,
      })
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <BadgeTag label="Seguro Salud Flexible" />

      <h1 className="quote-form__title">Creado para ti y tu familia</h1>

      <p className="quote-form__description">
        Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra asesoría. 100% online.
      </p>

      <div className="quote-form__section">
        <div className="quote-form__row">
          <div className="quote-form__group quote-form__group--select">
            <Select
              value={formData.documentType}
              onChange={handleDocumentTypeChange}
              options={[
                { label: "DNI", value: "DNI" },
                { label: "Pasaporte", value: "Pasaporte" },
                { label: "Carnet Extranjería", value: "CEX" },
              ]}
              className="quote-form__select"
            />
          </div>

          <div className="quote-form__group">
            <Input
              type="text"
              name="documentNumber"
              placeholder="Nro. de documento"
              value={formData.documentNumber}
              onChange={handleInputChange}
              className={`quote-form__input ${errors.documentNumber ? "quote-form__input--error" : ""}`}
            />
            {errors.documentNumber && <span className="quote-form__error">{errors.documentNumber}</span>}
          </div>
        </div>

        <div className="quote-form__group">
          <Input
            type="tel"
            name="phone"
            placeholder="Celular"
            value={formData.phone}
            onChange={handleInputChange}
            className={`quote-form__input ${errors.phone ? "quote-form__input--error" : ""}`}
          />
          {errors.phone && <span className="quote-form__error">{errors.phone}</span>}
        </div>
      </div>

      <div className="quote-form__section quote-form__section--checkboxes">
        <label className="quote-form__checkbox-label">
          <Checkbox name="privacyPolicy" checked={formData.privacyPolicy} onChange={handleCheckboxChange} />
          <span>Acepto la Política de Privacidad</span>
        </label>

        <label className="quote-form__checkbox-label">
          <Checkbox name="commercialPolicy" checked={formData.commercialPolicy} onChange={handleCheckboxChange} />
          <span>Acepto la Política Comunicaciones Comerciales</span>
        </label>

        <a href="#" className="quote-form__terms-link">
          Aplican Términos y Condiciones.
        </a>
      </div>

      <Button type="primary" htmlType="submit" loading={loading} className="quote-form__submit" block>
        Cotiza aquí
      </Button>
    </form>
  )
}

export default QuoteForm
