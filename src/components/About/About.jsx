import './About.css'

const About = () => {
  const stats = [
    { value: '3ro', label: 'Semestre EPN' },
    { value: '1+', label: 'Año en código' },
    { value: '∞', label: 'Ganas de aprender' },
  ]

  return (
    <section className="about" id="about">
      <div className="about__inner">
        <div className="section-header">
          <span className="section-tag">Sobre mí</span>
          <h2 className="section-title">Quién <span>soy</span></h2>
          <div className="section-line" />
        </div>

        <div className="about__grid">
          {/* Photo col */}
          <div className="about__photo-col">
            <div className="about__photo-frame">
              <img
                src="https://avatars.githubusercontent.com/Iblamegreg"
                alt="Gregory Araujo"
                className="about__photo"
              />
              <div className="about__photo-badge">
                <span>@Iblamegreg</span>
              </div>
            </div>

            <div className="about__stats">
              {stats.map((s) => (
                <div className="about__stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Text col */}
          <div className="about__text-col">
            <p className="about__paragraph">
              Soy estudiante de <strong>Tecnología en Desarrollo de Software</strong> en la
              Escuela Politécnica Nacional — ESFOT, cursando actualmente el 3er semestre.
            </p>
            <p className="about__paragraph">
              Tengo formación en metodología <strong>Scrum</strong> y experiencia desarrollando
              proyectos académicos en equipo. Me considero proactivo, adaptable y con
              hambre constante de aprender nuevas tecnologías.
            </p>
            <p className="about__paragraph">
              Mi pasión está en el <strong>desarrollo web fullstack</strong> — me gusta tanto
              construir interfaces atractivas como diseñar la lógica que las hace funcionar.
            </p>

            <div className="about__chips-label">Tecnologías que manejo</div>
            <div className="about__chips">
              {['Java', 'React', 'Python', 'C++', 'MySQL', 'Git', 'Spring Boot', 'Node.js'].map(t => (
                <span className="about__chip" key={t}>{t}</span>
              ))}
            </div>

            <div className="about__actions">
              <a
                href="https://github.com/Iblamegreg"
                className="btn btn--primary"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a href="#contact" className="btn btn--outline">Contáctame</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
