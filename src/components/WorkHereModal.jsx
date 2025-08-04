import React, { useState } from 'react'
import './WorkHereModal.css'

const WorkHereModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    location: '',
    email: '',
    phone: '',
    linkedin: '',
    experience: '',
    startup: '',
    goals: '',
    tools: '',
    teamwork: '',
    availability: '',
    uniqueness: '',
    role: '',
    success: ''
  })

  if (!isOpen) return null

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Work application:', formData)
    // Handle form submission here
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="work-here-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <div className="modal-close-btn">
          <div className="close-btn-bg">
            <button 
              className="modal-close-button"
              onClick={onClose}
              aria-label="Cerrar modal"
            >
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/f068323e86caf58e41f276d3b5d297a568d0fe18?width=76" 
                alt="Close" 
                className="close-icon"
              />
            </button>
          </div>
        </div>

        {/* Modal header */}
        <div className="work-modal-header">
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/b83c60683d861864898ea9e79e1d4ceec8daefe2?width=784" 
            alt="Work Here header"
            className="work-header-image"
          />
        </div>

        {/* Modal content */}
        <div className="work-modal-content">
          <h2 className="work-modal-title">
            Questionario del equipo
          </h2>
          
          <div className="work-modal-description">
            Gracias por tu interés en formar parte de nuestro equipo.
            <br /><br />
            Este cuestionario nos ayudará a conocerte mejor y entender cómo podrías aportar a la construcción de Only Pato desde sus primeras etapas.
          </div>

          <form onSubmit={handleSubmit} className="work-form">
            {/* Personal Information Section */}
            <div className="form-section">
              <h3 className="section-title">1. Información Personal</h3>
              
              <div className="form-row">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Nombre completo:"
                  className="form-input"
                />
              </div>
              
              <div className="form-row">
                <input
                  type="text"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="Edad:"
                  className="form-input"
                />
              </div>
              
              <div className="form-row">
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Ubicación:"
                  className="form-input"
                />
              </div>
              
              <div className="form-row">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email:"
                  className="form-input"
                />
              </div>
              
              <div className="form-row">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Teléfono de contacto:"
                  className="form-input"
                />
              </div>
              
              <div className="form-row">
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  placeholder="Perfil de LinkedIn (opcional):"
                  className="form-input"
                />
              </div>
            </div>

            {/* Experience Questions */}
            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Por qué te interesa formar parte de una startup?
                </label>
                <textarea
                  name="startup"
                  value={formData.startup}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Qué te gustaría lograr profesionalmente en los próximos 2 años?
                </label>
                <textarea
                  name="goals"
                  value={formData.goals}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Cuál es tu área principal de experiencia (tech, marketing, ventas, diseño, operaciones, etc.)
                </label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Qué herramientas dominas y cómo las usaste para resolver un problema complejo en un proyecto?
                </label>
                <textarea
                  name="tools"
                  value={formData.tools}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Qué valoras más en un equipo de trabajo?¿Tienes experiencia trabajando en equipos remotos o distribuidos?
                </label>
                <textarea
                  name="teamwork"
                  value={formData.teamwork}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Cuántas horas por semana puedes dedicarle al proyecto?
                </label>
                <textarea
                  name="availability"
                  value={formData.availability}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  ¿Qué podrías aportar tú que otra persona no?
                </label>
                <textarea
                  name="uniqueness"
                  value={formData.uniqueness}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  Si pudieras elegir cualquier rol dentro del equipo, ¿cuál sería y por qué?
                </label>
                <textarea
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="question-group">
                <label className="question-label">
                  Cuándo este proyecto tenga éxito, ¿qué te gustaría haber aportado para que eso ocurriera?
                </label>
                <textarea
                  name="success"
                  value={formData.success}
                  onChange={handleInputChange}
                  placeholder="escribe tu respuesta aqui..."
                  className="form-textarea"
                />
              </div>
            </div>

            <button type="submit" className="work-submit-button">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/7817ec1c106714029e4343746880d8101ed0febe?width=70" 
                alt="" 
                className="submit-icon"
              />
              <span>Muuuuuuy Agradecidos</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default WorkHereModal
