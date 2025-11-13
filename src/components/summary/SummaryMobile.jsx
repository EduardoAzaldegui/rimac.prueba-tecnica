import "@/components/summary/SummaryMobile.scss"

const SummaryMobile = ({ userData, selectedPlan, onBack }) => {
  const getPlanIcon = (planName) => {
    if (planName.includes("Clínica")) {
      return (
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="14" width="16" height="18" fill="#E84C89" rx="2" />
          <path d="M14 6L24 14H4L14 6Z" fill="#E84C89" />
          <circle cx="11" cy="20" r="1.5" fill="white" />
          <circle cx="18" cy="20" r="1.5" fill="white" />
          <rect x="12" y="24" width="2.5" height="4" fill="white" />
          <rect x="20" y="12" width="14" height="18" fill="#00BCD4" rx="2" />
          <circle cx="25" cy="18" r="2" fill="white" />
          <path d="M23 18L27 18M25 16L25 20" stroke="white" strokeWidth="1" />
        </svg>
      )
    } else if (planName.includes("Chequeo")) {
      return (
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="16" width="24" height="18" fill="#E84C89" rx="2" />
          <path d="M20 8L32 16H8L20 8Z" fill="#E84C89" />
          <circle cx="14" cy="22" r="2" fill="white" />
          <circle cx="26" cy="22" r="2" fill="white" />
          <path
            d="M20 27C18.5 27 17 28 17 29.5C17 31 18.5 32 20 32C21.5 32 23 29.5C23 28 21.5 27 20 27Z"
            fill="white"
          />
        </svg>
      )
    } else if (planName.includes("Fitness")) {
      return (
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="16" width="24" height="18" fill="#E84C89" rx="2" />
          <path d="M20 8L32 16H8L20 8Z" fill="#E84C89" />
          <circle cx="14" cy="22" r="1.5" fill="white" />
          <circle cx="26" cy="22" r="1.5" fill="white" />
          <path d="M16 20L18 25L22 23L24 28" stroke="white" strokeWidth="1.5" fill="none" />
        </svg>
      )
    }
    return (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 2L2 7V12C2 18.6 7.4 24 12 24C16.6 24 22 18.6 22 12V7L12 2Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    )
  }

  return (
    <div className="summary-mobile">
      <div className="summary-mobile__progress">
        <div className="summary-mobile__progress-header">
          <span className="summary-mobile__progress-icon">↺</span>
          <span className="summary-mobile__progress-text">PASO 2 DE 2</span>
        </div>
        <div className="summary-mobile__progress-bar">
          <div className="summary-mobile__progress-fill"></div>
        </div>
      </div>

      <div className="summary-mobile__content">
        <h1 className="summary-mobile__title">Resumen del seguro</h1>

        <div className="summary-mobile__section">
          <h3 className="summary-mobile__section-title">PRECIOS CALCULADOS PARA:</h3>
          <div className="summary-mobile__user">
            <span className="summary-mobile__user-icon">👤</span>
            <span className="summary-mobile__user-name">
              {userData?.name} {userData?.lastName}
            </span>
          </div>
        </div>

        <div className="summary-mobile__section">
          <h3 className="summary-mobile__section-title">Responsable de pago</h3>
          <div className="summary-mobile__info-row">
            <span className="summary-mobile__label">DNI:</span>
            <span className="summary-mobile__value">{userData?.documentNumber}</span>
          </div>
          <div className="summary-mobile__info-row">
            <span className="summary-mobile__label">Celular:</span>
            <span className="summary-mobile__value">{userData?.phone}</span>
          </div>
        </div>

        <div className="summary-mobile__section summary-mobile__section--last">
          <h3 className="summary-mobile__section-title">Plan elegido</h3>
          <div className="summary-mobile__plan">
            <div className="summary-mobile__plan-icon">{getPlanIcon(selectedPlan?.name)}</div>
            <div className="summary-mobile__plan-info">
              <div className="summary-mobile__plan-name">{selectedPlan?.name}</div>
              <div className="summary-mobile__plan-price">Costo del Plan: ${selectedPlan?.price} al mes</div>
            </div>
          </div>
        </div>

        <button className="summary-mobile__confirm-btn">Confirmar y Comprar</button>
      </div>
    </div>
  )
}

export default SummaryMobile
