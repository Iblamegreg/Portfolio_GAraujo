import './Projects.css'
import epnaccesible from '../../assets/EPN-Accesible.PNG'

const projects = [
  {
    id: 1,
    title: 'EPN Accesible',
    description: 'Sistema web informativo sobre accesibilidad en la Escuela Politécnica Nacional. Desarrollado de forma académica en equipo bajo metodología Scrum.',
    image: epnaccesible,
    tags: ['HTML', 'CSS', 'JavaScript', 'Trabajo en equipo'],
    github: '#',
    demo: 'https://epnaccesible.netlify.app/',
  },
]

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects__inner">
        <div className="section-header">
          <span className="section-tag">Portafolio</span>
          <h2 className="section-title">Mis <span>proyectos</span></h2>
          <div className="section-line" />
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card__img-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card__img"
                />
                <div className="project-card__img-overlay" />
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tags">
                  {project.tags.map(tag => (
                    <span className="project-card__tag" key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.github}
                    className="btn btn--outline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="btn btn--primary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Demo →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
