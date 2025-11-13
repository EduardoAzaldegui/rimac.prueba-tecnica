"use client"

import { useState, useEffect } from "react"
import { Spin } from "antd"
import { CheckCircleOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons"
import "./MobilePlan.scss"

const MobilePlan = ({ userName, onPlanSelect, onBack }) => {
  const [selectedOption, setSelectedOption] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(false)
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0)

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
  }

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan)
  }

  const handlePrevPlan = () => {
    if (currentPlanIndex > 0) {
      setCurrentPlanIndex(currentPlanIndex - 1)
    }
  }

  const handleNextPlan = () => {
    if (currentPlanIndex < plans.length - 1) {
      setCurrentPlanIndex(currentPlanIndex + 1)
    }
  }

  const currentPlan = plans[currentPlanIndex]

  return (
    <div className="mobile-plan">
      <button className="mobile-plan__back" onClick={onBack}>
        ← Volver
      </button>

      <div className="mobile-plan__step-indicator">
        <span className="mobile-plan__step-text">Paso 1 de 3</span>
      </div>

      <div className="mobile-plan__header">
        <h2 className="mobile-plan__title">{userName} ¿Para quién deseas cotizar?</h2>
        <p className="mobile-plan__subtitle">Selecciona la opción que se ajuste más a tus necesidades.</p>
      </div>

      <div className="mobile-plan__options">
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
            className={`mobile-plan__option ${selectedOption === option.id ? "mobile-plan__option--selected" : ""}`}
            onClick={() => handleSelectOption(option.id)}
            role="button"
            tabIndex={0}
          >
            <div className="mobile-plan__option-radio">
              {selectedOption === option.id && <div className="mobile-plan__option-radio-inner" />}
            </div>
            <div className="mobile-plan__option-content">
              <h3 className="mobile-plan__option-label">{option.label}</h3>
              <p className="mobile-plan__option-description">{option.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedOption && (
        <div className="mobile-plan__plans">
          {loading ? (
            <div className="mobile-plan__loading">
              <Spin />
            </div>
          ) : plans.length > 0 ? (
            <div className="mobile-plan__carousel">
              {currentPlan && (
                <div
                  className={`mobile-plan__plan-card ${selectedPlan?.name === currentPlan.name ? "mobile-plan__plan-card--selected" : ""}`}
                  onClick={() => handleSelectPlan(currentPlan)}
                  role="button"
                  tabIndex={0}
                >
                  {currentPlan.isRecommended && <div className="mobile-plan__plan-badge">¡Plan recomendado!</div>}

                  {selectedPlan?.name === currentPlan.name && (
                    <div className="mobile-plan__plan-checkmark">
                      <CheckCircleOutlined />
                    </div>
                  )}

                  <div className="mobile-plan__plan-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 2L2 7V12C2 18.6 7.4 24 12 24C16.6 24 22 18.6 22 12V7L12 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </div>

                  <h3 className="mobile-plan__plan-name">{currentPlan.name}</h3>

                  <div className="mobile-plan__plan-price">
                    <span className="mobile-plan__price-label">COSTO DEL PLAN</span>
                    <span className="mobile-plan__price-amount">${currentPlan.price} al mes</span>
                  </div>

                  <ul className="mobile-plan__plan-features">
                    {currentPlan.description && Array.isArray(currentPlan.description)
                      ? currentPlan.description.map((feature, idx) => (
                          <li key={idx}>
                            <span className="mobile-plan__feature-bullet">■</span>
                            {feature}
                          </li>
                        ))
                      : null}
                  </ul>

                  <button className="mobile-plan__plan-select-btn" onClick={() => onPlanSelect(currentPlan)}>
                    Seleccionar plan
                  </button>
                </div>
              )}

              <div className="mobile-plan__carousel-nav">
                <button
                  className="mobile-plan__carousel-btn"
                  onClick={handlePrevPlan}
                  disabled={currentPlanIndex === 0}
                >
                  <LeftOutlined />
                </button>
                <span className="mobile-plan__carousel-counter">
                  {currentPlanIndex + 1} / {plans.length}
                </span>
                <button
                  className="mobile-plan__carousel-btn"
                  onClick={handleNextPlan}
                  disabled={currentPlanIndex === plans.length - 1}
                >
                  <RightOutlined />
                </button>
              </div>
            </div>
          ) : (
            <div className="mobile-plan__empty">No se encontraron planes disponibles</div>
          )}
        </div>
      )}
    </div>
  )
}

export default MobilePlan
