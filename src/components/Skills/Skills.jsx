import './Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    icon: '◈',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'Backend',
    icon: '◆',
    skills: ['Java', 'Spring Boot', 'Node.js', 'Python'],
  },
  {
    category: 'Bases de datos',
    icon: '◉',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    category: 'Herramientas',
    icon: '◇',
    skills: ['Git', 'GitHub', 'VS Code', 'Scrum'],
  },
]

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills__inner">
        <div className="section-header">
          <span className="section-tag">Habilidades</span>
          <h2 className="section-title">Mi <span>stack</span></h2>
          <div className="section-line" />
        </div>

        <div className="skills__grid">
          {skillGroups.map((group) => (
            <div className="skills__card" key={group.category}>
              <div className="skills__card-header">
                <span className="skills__card-icon">{group.icon}</span>
                <h3 className="skills__card-title">{group.category}</h3>
              </div>
              <ul className="skills__list">
                {group.skills.map((skill) => (
                  <li className="skills__item" key={skill}>
                    <span className="skills__item-dot" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
