import './Hero.css'
import grego from '../../assets/gregory.jpg'

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero__content">
        <p className="hero__greeting fade-up fade-up-1">Hola, soy</p>
        <h1 className="hero__name fade-up fade-up-2">
          Gregory<br />
          <span>Araujo</span>
        </h1>
        <p className="hero__role fade-up fade-up-3">
          Estudiante · Desarrollo de Software
        </p>
        <p className="hero__description fade-up fade-up-4">
          Apasionado por construir aplicaciones web modernas.
          Estudiante de la <strong>Escuela Politécnica Nacional — ESFOT</strong>.
        </p>
        <div className="hero__buttons fade-up fade-up-5">
          <a href="#projects" className="btn btn--primary">Ver proyectos</a>
          <a href="#contact" className="btn btn--outline">Contáctame</a>
        </div>
      </div>

      <div className="hero__image-wrap fade-up fade-up-3">
        <div className="hero__image-glow" />
        <div className="hero__image-container">
          <img
            src={grego}
            alt="Gregory Araujo"
            className="hero__image"
          />
        </div>
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Disponible para prácticas
        </div>
      </div>

      <div className="hero__scroll-hint">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}

export default Hero
