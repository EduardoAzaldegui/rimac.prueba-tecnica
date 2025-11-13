"use client"

import { useState, useEffect } from "react"
import { Spin } from "antd"
import { CheckCircleOutlined } from "@ant-design/icons"
import { getPlanIcon } from "../icons/PlanIcons"
import "./DesktopPlan.scss"

const DesktopPlan = ({ userName, onPlanSelect, onBack }) => {
  const [selectedOption, setSelectedOption] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true)
        console.log("[v0] Fetching plans from API...")
        const response = await fetch("https://rimac-front-end-challenge.netlify.app/api/plans.json")
        const data = await response.json()
        console.log("[v0] Plans fetched:", data)
        setPlans(data?.list || [])
      } catch (error) {
        console.error("[v0] Error fetching plans:", error)
        setPlans([])
      } finally {
        setLoading(false)
      }
    }

    fetchPlans()
  }, [])

  const handleSelectOption = (option) => {
    console.log("[v0] Selected option:", option)
    setSelectedOption(option)
  }

  const handleSelectPlan = (plan) => {
    console.log("[v0] Selected plan:", plan)
    console.log("[v0] About to call onPlanSelect with:", plan)
    console.log("[v0] onPlanSelect function exists:", typeof onPlanSelect)
    setSelectedPlan(plan)
    // Call the parent handler to move to summary
    onPlanSelect(plan)
    console.log("[v0] onPlanSelect called successfully")
  }

  const isRecommended = (index, totalPlans) => {
    return index === Math.floor(totalPlans / 2)
  }

  return (
    <div className="desktop-plan">
      {/* Step indicator section */}
      <div className="desktop-plan__steps">
        <div className="desktop-plan__breadcrumb">
          <span className="desktop-plan__breadcrumb-item desktop-plan__breadcrumb-item--active">
            <span className="desktop-plan__breadcrumb-number">1</span>
            Planes y coberturas
          </span>
          <span className="desktop-plan__breadcrumb-separator">·····</span>
          <span className="desktop-plan__breadcrumb-item">
            <span className="desktop-plan__breadcrumb-number">2</span>
            Resumen
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="desktop-plan__content">
        <button className="desktop-plan__back" onClick={onBack}>
          <span className="desktop-plan__back-icon">⟲</span> Volver
        </button>

        <div className="desktop-plan__header">
          <h2 className="desktop-plan__title">{userName} ¿Para quién deseas cotizar?</h2>
          <p className="desktop-plan__subtitle">Selecciona la opción que se ajuste más a tus necesidades.</p>
        </div>

        <div className="desktop-plan__options">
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
              className={`desktop-plan__option ${selectedOption === option.id ? "desktop-plan__option--selected" : ""}`}
              onClick={() => handleSelectOption(option.id)}
              role="button"
              tabIndex={0}
            >
              <div className="desktop-plan__option-radio">
                {selectedOption === option.id && <div className="desktop-plan__option-radio-inner" />}
              </div>
              <div className="desktop-plan__option-content">
                <h3 className="desktop-plan__option-label">{option.label}</h3>
                <p className="desktop-plan__option-description">{option.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedOption && (
          <div className="desktop-plan__plans">
            {console.log("[v0] Rendering plans. Loading:", loading, "Plans count:", plans.length)}
            {loading ? (
              <div className="desktop-plan__loading">
                <Spin />
              </div>
            ) : plans.length > 0 ? (
              <div className="desktop-plan__grid">
                {plans.map((plan, index) => (
                  <div
                    key={index}
                    className={`desktop-plan__plan-card ${selectedPlan?.name === plan.name ? "desktop-plan__plan-card--selected" : ""}`}
                    onClick={() => handleSelectPlan(plan)}
                    role="button"
                    tabIndex={0}
                  >
                    {isRecommended(index, plans.length) && (
                      <div className="desktop-plan__plan-badge">¡Plan recomendado!</div>
                    )}

                    {selectedPlan?.name === plan.name && (
                      <div className="desktop-plan__plan-checkmark">
                        <CheckCircleOutlined />
                      </div>
                    )}

                    <div className="desktop-plan__plan-icon">{getPlanIcon(plan.name)}</div>

                    <h3 className="desktop-plan__plan-name">{plan.name}</h3>

                    <div className="desktop-plan__plan-price">
                      <span className="desktop-plan__price-label">COSTO DEL PLAN</span>
                      <span className="desktop-plan__price-amount">${plan.price} al mes</span>
                    </div>

                    <ul className="desktop-plan__plan-features">
                      {plan.description && Array.isArray(plan.description)
                        ? plan.description.map((feature, idx) => (
                            <li key={idx}>
                              <span className="desktop-plan__feature-bullet">■</span>
                              {feature}
                            </li>
                          ))
                        : null}
                    </ul>

                    <button className="desktop-plan__plan-select-btn" onClick={() => handleSelectPlan(plan)}>
                      Seleccionar plan
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="desktop-plan__empty">No se encontraron planes disponibles</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default DesktopPlan
