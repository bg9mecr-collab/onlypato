import React, { useState } from 'react'
import './DuckClubModal.css'

const DuckClubModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    address: ''
  })

  if (!isOpen) return null

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Duck Club subscription:', formData)
    // Handle form submission here
    onClose()
  }

  return (
    <div className="duck-club-modal-overlay">
      <div className="duck-club-modal-container">
        {/* Close button */}
        <div className="duck-close-button-container">
          <div className="duck-close-button-bg">
            <button
              className="duck-close-button"
              onClick={onClose}
              aria-label="Cerrar modal"
            >
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/f068323e86caf58e41f276d3b5d297a568d0fe18?width=76"
                alt="Close"
                className="duck-close-icon"
              />
            </button>
          </div>
        </div>

        {/* Modal header image */}
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/3d826418b0ee15b349c7abb2aa96180af5e47246?width=792"
          alt="Duck Club header"
          className="duck-modal-header-image"
        />

        {/* Modal content container */}
        <div className="duck-modal-content-container">
          <h3 className="duck-modal-title">
            EL PATO VA A REPARTIR. ¿TE APUNTAS?
          </h3>

          <div className="duck-modal-description">
            El ritual más salvaje del pato está a punto de empezar en Barcelona.
            Cajas exclusivas.
            Maridajes épicos.
            Platos listos para el horno que no perdonan.

            Sólo para miembros. Sólo para los que están dentro.

            Déjanos tu email y código postal y sé de los primeros en probar el delivery más bestia del país.
          </div>

          <div className="duck-modal-cta">
            ¡¡¡ Apúntate antes de que vuele !!!
          </div>

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="duck-club-form">
            <div className="duck-form-section">
              <div className="duck-form-group">
                <label htmlFor="email" className="duck-form-label">
                  Dirección de correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="escribe tu email aqui..."
                  className="duck-form-input"
                  required
                />
              </div>
            </div>

            <div className="duck-form-section">
              <div className="duck-form-group">
                <label htmlFor="address" className="duck-form-label">
                  Dirección / Código Postal
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="escribe tu direccion aqui..."
                  className="duck-form-input"
                  required
                />
              </div>
            </div>

            <button type="submit" className="duck-submit-button">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/7817ec1c106714029e4343746880d8101ed0febe?width=70"
                alt=""
                className="duck-submit-icon"
              />
              <span>QUIERO ENTRAR</span>
            </button>
          </form>
        </div>

        {/* Duck product image */}
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/dec4d8f7406c96d5430bff1b18813c98bac52a5b?width=247"
          alt="Duck product"
          className="duck-product-image"
        />

        {/* Duck Club title */}
        <h2 className="duck-club-title">Duck Club</h2>
      </div>
    </div>
  )
}

export default DuckClubModal
