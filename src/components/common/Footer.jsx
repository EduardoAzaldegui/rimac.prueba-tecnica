import "./Footer.scss"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <img src="/images/footer-logo.png" alt="RIMAC Logo" className="footer__logo" />
        <p className="footer__copyright">© 2023 RIMAC Seguros y Reaseguros.</p>
      </div>
    </footer>
  )
}

export default Footer
