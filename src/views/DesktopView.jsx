"use client"

import { useEffect } from "react"
import Header from "@/components/common/Header"
import Footer from "@/components/common/Footer"
import QuoteForm from "@/components/forms/QuoteForm"
import DesktopPlan from "@/components/plans/DesktopPlan"
import SummaryDesktop from "@/components/summary/SummaryDesktop"
import "./DesktopView.scss"

const DesktopView = ({ currentStep, userData, selectedPlan, onQuoteSubmit, onPlanSelect, onBack, onBackToPlans }) => {
  useEffect(() => {
    if (currentStep === "plans" && !userData.name) {
      const fetchUserData = async () => {
        try {
          const response = await fetch("https://rimac-front-end-challenge.netlify.app/api/user.json")
          const data = await response.json()
          onQuoteSubmit({
            ...userData,
            name: data.name,
            lastName: data.lastName,
            birthDay: data.birthDay,
          })
        } catch (error) {
          console.error("[v0] Error fetching user data:", error)
        }
      }
      fetchUserData()
    }
  }, [currentStep, userData, onQuoteSubmit])

  return (
    <div className="desktop-view">
      <Header />
      {currentStep === "quote" ? (
        <>
          <section className="desktop-view__content desktop-view__content--quote">
            <aside className="desktop-view__image">
              <img src="/images/family.png" alt="Happy family with insurance" className="desktop-view__image-img" />
            </aside>
            <div className="desktop-view__form-container">
              <QuoteForm onSubmit={onQuoteSubmit} />
            </div>
          </section>
          <Footer />
        </>
      ) : currentStep === "plans" ? (
        <section className="desktop-view__content desktop-view__content--plans">
          <div className="desktop-view__form-container desktop-view__form-container--plans">
            <DesktopPlan userName={userData?.name || "Rocío"} onPlanSelect={onPlanSelect} onBack={onBack} />
          </div>
        </section>
      ) : (
        <section className="desktop-view__content desktop-view__content--summary">
          <SummaryDesktop userData={userData} selectedPlan={selectedPlan} onBack={onBackToPlans} />
        </section>
      )}
    </div>
  )
}

export default DesktopView
