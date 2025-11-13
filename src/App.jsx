"use client"

import { useEffect, useState } from "react"
import DesktopView from "./views/DesktopView"
import MobileView from "./views/MobileView"
import "./App.scss"

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [currentStep, setCurrentStep] = useState("quote") // quote, plans, or summary
  const [userData, setUserData] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const handleQuoteSubmit = (data) => {
    setUserData(data)
    setCurrentStep("plans")
  }

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan)
    setCurrentStep("summary")
  }

  const handleBackToQuote = () => {
    setCurrentStep("quote")
  }

  const handleBackToPlans = () => {
    setCurrentStep("plans")
  }

  return (
    <main className="app">
      {isMobile ? (
        <MobileView
          currentStep={currentStep}
          userData={userData}
          selectedPlan={selectedPlan}
          onQuoteSubmit={handleQuoteSubmit}
          onPlanSelect={handlePlanSelect}
          onBack={handleBackToQuote}
          onBackToPlans={handleBackToPlans}
        />
      ) : (
        <DesktopView
          currentStep={currentStep}
          userData={userData}
          selectedPlan={selectedPlan}
          onQuoteSubmit={handleQuoteSubmit}
          onPlanSelect={handlePlanSelect}
          onBack={handleBackToQuote}
          onBackToPlans={handleBackToPlans}
        />
      )}
    </main>
  )
}

export default App
