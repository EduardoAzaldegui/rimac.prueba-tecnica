"use client"

import { useState, useEffect } from "react"
import { Spin } from "antd"
import { CheckCircleOutlined } from "@ant-design/icons"
import { getPlanIcon } from "../icons/PlanIcons"
import "./PlansSelection.scss"

const PlansSelection = ({ userName, onPlanSelect, onBack }) => {
  const [selectedOption, setSelectedOption] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://rimac-front-end-challenge.netlify.app/api/plans.json")
        const data = await response.json()
        setPlans(data?.list || [])
      } catch (error) {
        console.error("Error fetching plans:", error)
        setPlans([])
      } finally {
        setLoading(false)
      }
    }

    fetchPlans()
  }, [])

  const handleSelectOption = (option) => {
    setSelectedOption(option)
    setSelectedPlan(null)
  }

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan)
    onPlanSelect(plan)
  }

  return (
    <div className="plans-selection">
      <div className="plans-selection__breadcrumb">
        <span className="plans-selection__breadcrumb-item plans-selection__breadcrumb-item--active">
          <span className="plans-selection__breadcrumb-number">1</span>
          Planes y coberturas
        </span>
        <span className="plans-selection__breadcrumb-separator">·····</span>
        <span className="plans-selection__breadcrumb-item">
          <span className="plans-selection__breadcrumb-number">2</span>
          Resumen
        </span>
      </div>

      <button className="plans-selection__back" onClick={onBack}>
        <span className="plans-selection__back-icon">⟲</span> Volver
      </button>

      <div className="plans-selection__header">
        <h2 className="plans-selection__title">{userName} ¿Para quién deseas cotizar?</h2>
        <p className="plans-selection__subtitle">Selecciona la opción que se ajuste más a tus necesidades.</p>
      </div>

      <div className="plans-selection__options">
        {[
          { id: "for-me", label: "Para mí", description: "Cobertura de salud y seguro familias y al asegurado." },
          {
            id: "for-others",
            label: "Para alguien más",
            description: "Realiza una cotización para uno de tus familiares o cualquier persona.",
          },
        ].map((option) => (
          <div
            key={option.id}
            className={`plans-selection__option ${selectedOption === option.id ? "plans-selection__option--selected" : ""}`}
            onClick={() => handleSelectOption(option.id)}
            role="button"
            tabIndex={0}
          >
            <div className="plans-selection__option-radio">
              {selectedOption === option.id && <div className="plans-selection__option-radio-inner" />}
            </div>
            <div className="plans-selection__option-content">
              <h3 className="plans-selection__option-label">{option.label}</h3>
              <p className="plans-selection__option-description">{option.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedOption && (
        <div className="plans-selection__plans">
          {loading ? (
            <div className="plans-selection__loading">
              <Spin />
            </div>
          ) : plans.length > 0 ? (
            <div className="plans-selection__grid">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`plans-selection__plan-card ${selectedPlan?.name === plan.name ? "plans-selection__plan-card--selected" : ""}`}
                  onClick={() => handleSelectPlan(plan)}
                  role="button"
                  tabIndex={0}
                >
                  {plan.isRecommended && <div className="plans-selection__plan-badge">¡Plan recomendado!</div>}

                  {selectedPlan?.name === plan.name && (
                    <div className="plans-selection__plan-checkmark">
                      <CheckCircleOutlined />
                    </div>
                  )}

                  <div className="plans-selection__plan-icon">{getPlanIcon(plan.name)}</div>

                  <h3 className="plans-selection__plan-name">{plan.name}</h3>

                  <div className="plans-selection__plan-price">
                    <span className="plans-selection__price-label">COSTO DEL PLAN</span>
                    <span className="plans-selection__price-amount">${plan.price} al mes</span>
                  </div>

                  <ul className="plans-selection__plan-features">
                    {plan.description && Array.isArray(plan.description)
                      ? plan.description.map((feature, idx) => (
                          <li key={idx}>
                            <span className="plans-selection__feature-bullet">■</span>
                            {feature}
                          </li>
                        ))
                      : null}
                  </ul>

                  <button className="plans-selection__plan-select-btn" onClick={() => handleSelectPlan(plan)}>
                    Seleccionar plan
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="plans-selection__empty">No se encontraron planes disponibles</div>
          )}
        </div>
      )}
    </div>
  )
}

export default PlansSelection
