"use client"

import { useEffect } from "react"
import Header from "@/components/common/Header"
import Footer from "@/components/common/Footer"
import QuoteForm from "@/components/forms/QuoteForm"
import MobilePlan from "@/components/plans/MobilePlan"
import SummaryMobile from "@/components/summary/SummaryMobile"
import "./MobileView.scss"

const MobileView = ({ currentStep, userData, selectedPlan, onQuoteSubmit, onPlanSelect, onBack, onBackToPlans }) => {
  useEffect(() => {
    if (currentStep === "plans" && !userData.name) {
      const fetchUserData = async () => {
        try {
          const response = await fetch("https://rimac-front-end-challenge.netlify.app/api/user.json")
          const data = await response.json()
          // Update userData with API response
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
    <div className="mobile-view">
      <Header />
      <section className="mobile-view__content">
        {currentStep === "quote" ? (
          <>
            <div className="mobile-view__image-container">
              <img src="/images/family.png" alt="Happy family with insurance" className="mobile-view__image" />
            </div>
            <QuoteForm onSubmit={onQuoteSubmit} />
          </>
        ) : currentStep === "plans" ? (
          <MobilePlan userName={userData?.name || "Rocío"} onPlanSelect={onPlanSelect} onBack={onBack} />
        ) : (
          <SummaryMobile userData={userData} selectedPlan={selectedPlan} onBack={onBackToPlans} />
        )}
      </section>
      {currentStep === "quote" && <Footer />}
    </div>
  )
}

export default MobileView
