import React, { useState } from 'react'
import './WorkHere.css'

const WorkHere = () => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    location: '',
    email: '',
    phone: '',
    linkedin: '',
    experience: '',
    tools: '',
    startup: '',
    goals: '',
    hours: '',
    unique: '',
    role: '',
    success: '',
    teamwork: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    // Show success message or redirect
    alert('¡Gracias por tu aplicación! Te contactaremos pronto.')
    setShowForm(false)
  }

  return (
    <div className="work-page">
      <div className="page-container">
        {/* Page Header */}
        <section className="work-header">
          <h1 className="page-title">
            ¿QUIERES<br />
            TRABAJARCON NOSOTROS?
          </h1>
          
          <div className="header-subtitle">
            BUSCAMOS PERSONAS APASIONADAS, RÁPIDAS Y EXIGENTES.
          </div>
        </section>

        {/* Content Section */}
        <section className="work-content">
          <div className="content-images">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/03c2f5af66553cd2425dc558fcb6267083d21d0f?width=372" 
              alt="Team member 1"
              className="team-image team-1"
            />
            
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/14940ba02a20f5c99ddfedd30779af063c8461d7?width=496" 
              alt="Team member 2"
              className="team-image team-2"
            />
          </div>
          
          <div className="work-description">
            <p className="description-text">
              GENTE QUE PIENSE DIFERENTE, QUE AME LA GASTRONOMÍA Y QUE NO TENGA MIEDO A ROMPER LAS REGLAS.
            </p>
            
            <p className="description-bottom">
              VALORAMOS LA ACTITUD, LA CREATIVIDAD Y LAS GANAS DE CRECER. SI VIENES A SUMAR, AQUÍ HAY ESPACIO PARA TI.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="work-cta">
          <svg className="arrow-cta" width="41" height="41" viewBox="0 0 41 41" fill="none">
            <path d="M25.101 17.4518L13.9481 28.6048L12.366 27.0227L23.5189 15.8697L13.9591 16.5697L14.157 14.1569L27.8139 13.1569L26.8139 26.8137L24.401 27.0116L25.101 17.4518Z" fill="black"/>
          </svg>
          
          <div className="cta-badge">
            <span>¡SOY YO!</span>
          </div>
          
          <button 
            className="apply-button"
            onClick={() => setShowForm(true)}
          >
            APLICAR AHORA
          </button>
        </section>

        {/* Application Form Modal */}
        {showForm && (
          <div className="form-modal">
            <div className="form-overlay" onClick={() => setShowForm(false)}></div>
            <div className="form-container">
              <button 
                className="close-form"
                onClick={() => setShowForm(false)}
                aria-label="Cerrar formulario"
              >
                <div className="close-icon">×</div>
              </button>
              
              <div className="form-header">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/b83c60683d861864898ea9e79e1d4ceec8daefe2?width=784" 
                  alt="Application background"
                  className="form-bg"
                />
                
                <h2 className="form-title">Questionario del equipo</h2>
                <p className="form-subtitle">
                  Gracias por tu interés en formar parte de nuestro equipo.
                  <br /><br />
                  Este cuestionario nos ayudará a conocerte mejor y entender cómo podrías aportar a la construcción de Only Pato desde sus primeras etapas.
                </p>
              </div>
              
              <form className="application-form" onSubmit={handleSubmit}>
                <div className="form-section">
                  <h3 className="section-title">1. Información Personal</h3>
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Nombre completo:"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="number"
                      name="age"
                      placeholder="Edad:"
                      value={formData.age}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      name="location"
                      placeholder="Ubicación:"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email:"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Teléfono de contacto:"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="url"
                      name="linkedin"
                      placeholder="Perfil de LinkedIn (opcional):"
                      value={formData.linkedin}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Por qué te interesa formar parte de una startup?</label>
                    <textarea
                      name="startup"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.startup}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Qué te gustaría lograr profesionalmente en los próximos 2 años?</label>
                    <textarea
                      name="goals"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.goals}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Cuál es tu área principal de experiencia (tech, marketing, ventas, diseño, operaciones, etc.)</label>
                    <textarea
                      name="experience"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.experience}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Qué herramientas dominas y cómo las usaste para resolver un problema complejo en un proyecto?</label>
                    <textarea
                      name="tools"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.tools}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Qué valoras más en un equipo de trabajo?¿Tienes experiencia trabajando en equipos remotos o distribuidos?</label>
                    <textarea
                      name="teamwork"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.teamwork}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Cuántas horas por semana puedes dedicarle al proyecto?</label>
                    <textarea
                      name="hours"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.hours}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>¿Qué podrías aportar tú que otra persona no?</label>
                    <textarea
                      name="unique"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.unique}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>Si pudieras elegir cualquier rol dentro del equipo, ¿cuál sería y por qué?</label>
                    <textarea
                      name="role"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.role}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>Cuándo este proyecto tenga éxito, ¿qué te gustaría haber aportado para que eso ocurriera?</label>
                    <textarea
                      name="success"
                      placeholder="escribe tu respuesta aqui..."
                      value={formData.success}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="submit-button">
                  <svg className="submit-icon" width="35" height="35" viewBox="0 0 35 35" fill="none">
                    <path d="M17.5 0C27.165 0 35 7.835 35 17.5S27.165 35 17.5 35 0 27.165 0 17.5 7.835 0 17.5 0z" fill="#fff"/>
                  </svg>
                  <span>Muuuuuuy Agradecidos</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default WorkHere
