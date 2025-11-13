"use client"

import { useEffect, useState } from "react"
import "./Header.scss"

const Header = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  if (isMobile) {
    return (
      <header className="header header--mobile">
        <div className="header__container">
          <img src="/images/header-logo.png" alt="RIMAC Logo" className="header__logo" />
          <a href="tel:+51014116001" className="header__phone">
            ☎ (01) 411 6001
          </a>
        </div>
      </header>
    )
  }

  return (
    <header className="header header--desktop">
      <div className="header__container">
        <img src="/images/header-logo.png" alt="RIMAC Logo" className="header__logo" />
        <nav className="header__nav">
          <span className="header__text">¡Compra por este medio!</span>
          <a href="tel:+51014116001" className="header__phone">
            ☎ (01) 411 6001
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
