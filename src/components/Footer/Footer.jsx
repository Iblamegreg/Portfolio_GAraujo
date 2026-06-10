import './Footer.css'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo">Iblame<span>greg</span></span>
            <p className="footer__tagline">
              Mi código no funciona, no tengo idea de por qué. <br />Mi código sí funciona, no tengo idea de por qué.
            </p>
          </div>

          <nav className="footer__nav">
            <p className="footer__nav-label">Navegación</p>
            <ul className="footer__nav-links">
              <li><a href="#hero">Inicio</a></li>
              <li><a href="#about">Sobre mí</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Proyectos</a></li>
              <li><a href="#contact">Contacto</a></li>
            </ul>
          </nav>

          <div className="footer__social">
            <p className="footer__nav-label">Redes</p>
            <div className="footer__social-links">
              <a href="https://github.com/Iblamegreg" target="_blank" rel="noreferrer" className="footer__social-link">
                GitHub
              </a>
              <a href="https://linkedin.com/in/iblamegreg" target="_blank" rel="noreferrer" className="footer__social-link">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Gregory Araujo — ESFOT (EPN)
          </p>
          <p className="footer__copy footer__copy--right">
            Hecho con React + Vite
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
