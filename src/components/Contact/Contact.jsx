import { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <div className="section-header">
          <span className="section-tag">Contacto</span>
          <h2 className="section-title">Hablemos <span>.</span></h2>
          <div className="section-line" />
        </div>

        <div className="contact__grid">
          {/* Info col */}
          <div className="contact__info">
            <p className="contact__intro">
              Estoy abierto a oportunidades de prácticas, proyectos colaborativos
              y cualquier idea interesante. ¡No dudes en escribirme!
            </p>

            <div className="contact__links">
              <a
                href="mailto:gregory.araujo@epn.edu.ec"
                className="contact__link"
              >
                <span className="contact__link-icon">✉</span>
                <span className="contact__link-text">
                  <small>Email</small>
                  gregory.araujo@epn.edu.ec
                </span>
              </a>

              <a
                href="https://linkedin.com/in/iblamegreg"
                className="contact__link"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact__link-icon">in</span>
                <span className="contact__link-text">
                  <small>LinkedIn</small>
                  /in/iblamegreg
                </span>
              </a>

              <a
                href="https://github.com/Iblamegreg"
                className="contact__link"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact__link-icon">GH</span>
                <span className="contact__link-text">
                  <small>GitHub</small>
                  @Iblamegreg
                </span>
              </a>
            </div>
          </div>

          {/* Form col */}
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <span className="contact__success-icon">✓</span>
                <h3>¡Mensaje enviado!</h3>
                <p>Gracias por escribirme. Te responderé pronto.</p>
                <button
                  className="btn btn--outline"
                  onClick={() => setSent(false)}
                >
                  Enviar otro
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="name">Nombre</label>
                  <input
                    className="contact__input"
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div className="contact__field">
                  <label className="contact__label" htmlFor="email">Email</label>
                  <input
                    className="contact__input"
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    required
                  />
                </div>

                <div className="contact__field">
                  <label className="contact__label" htmlFor="message">Mensaje</label>
                  <textarea
                    className="contact__input contact__textarea"
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="¿En qué puedo ayudarte?"
                    rows={5}
                    required
                  />
                </div>

                <button type="submit" className="btn btn--primary contact__submit">
                  Enviar mensaje →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
