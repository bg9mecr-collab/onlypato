import React, { useState } from 'react'
import './DuckClub.css'

const DuckClub = () => {
  const [showForm, setShowForm] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [formData, setFormData] = useState({
    email: '',
    address: ''
  })

  const slides = [
    {
      title: "El Producto",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/78421690b23051d2170224a85542e517f7e30ca5?width=291",
      description: "Productos exclusivos de pato de la más alta calidad"
    },
    {
      title: "La Explicación",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/d0a832142b6638d954bed3044fe442709f6e91b3?width=224",
      description: "Todo lo que necesitas saber sobre nuestros productos"
    },
    {
      title: "y la Botella",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/0e49c3702c58bd648481f3822ab881fbf4aebd8f?width=190",
      description: "Maridajes perfectos para cada experiencia"
    }
  ]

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
    console.log('Duck Club registration:', formData)
    alert('¡Bienvenido al Duck Club! Te contactaremos pronto.')
    setShowForm(false)
    setFormData({ email: '', address: '' })
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="duck-club-page">
      <div className="page-container">
        {/* Page Header */}
        <section className="duck-club-header">
          <h1 className="club-title">EL DUCK CLUB</h1>
          
          <div className="club-subtitle">
            ES FÁCIL Y CADA MES<br />
            LLEGA A CASA.
          </div>
          
          <div className="club-description">
            TU SOLO ESCOGE EL Producto Indispensable
          </div>
        </section>

        {/* Carousel Section */}
        <section className="club-carousel">
          <div className="carousel-header">
            <button 
              className="carousel-nav prev"
              onClick={prevSlide}
              aria-label="Anterior"
            >
              <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
                <path d="M4.88532 7.0088H12.4866V5.93053H4.88532L8.38159 2.91135L7.49191 2.15656L2.49725 6.46967L7.49191 10.7828L8.38159 10.028L4.88532 7.0088Z" fill="black"/>
              </svg>
            </button>
            
            <div className="slide-counter">
              <span>{currentSlide + 1}/3</span>
            </div>
            
            <button 
              className="carousel-nav next"
              onClick={nextSlide}
              aria-label="Siguiente"
            >
              <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
                <path d="M10.0986 7.0088H2.49731L2.49731 5.93053H10.0986L6.6023 2.91135L7.49197 2.15656L12.4866 6.46967L7.49197 10.7828L6.6023 10.028L10.0986 7.0088Z" fill="black"/>
              </svg>
            </button>
          </div>

          <div className="carousel-content">
            <div className="slide-item">
              <img 
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="slide-image"
              />
              <h3 className="slide-title">{slides[currentSlide].title}</h3>
            </div>
          </div>

          <div className="carousel-actions">
            <svg className="arrow-more" width="41" height="41" viewBox="0 0 41 41" fill="none">
              <path d="M25.1008 17.4518L13.9478 28.6048L12.3657 27.0227L23.5187 15.8697L13.9589 16.5697L14.1568 14.1569L27.8137 13.1569L26.8136 26.8137L24.4008 27.0116L25.1008 17.4518Z" fill="black"/>
            </svg>
            
            <div className="more-badge">
              <span>MÁS</span>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="products-section">
          <h2 className="products-title">EN CADA PAQUETE VIENEN:</h2>
          
          <div className="products-grid">
            <div className="product-item">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/f39813307d30664851cc2a0b514d95d74c1b7cf0?width=358" 
                alt="Video explicativo"
                className="product-image"
              />
              <h3 className="product-title">Link Video Explicativo</h3>
            </div>
            
            <div className="product-item">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/b38cf771c8930ee30be0ea3df1bc0ad0ebd8fe57?width=300" 
                alt="Botella maridaje"
                className="product-image"
              />
              <h3 className="product-title">y la Botella.</h3>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="club-cta">
          <button 
            className="join-club-button"
            onClick={() => setShowForm(true)}
          >
            <span>ÚNETE AL DUCK CLUB</span>
          </button>
          
          <p className="cta-description">
            Recibe productos exclusivos cada mes directamente en tu casa
          </p>
        </section>

        {/* Registration Form Modal */}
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
                  src="https://api.builder.io/api/v1/image/assets/TEMP/dec4d8f7406c96d5430bff1b18813c98bac52a5b?width=247" 
                  alt="Duck Club member"
                  className="form-mascot"
                />
                
                <h2 className="form-title">Duck Club</h2>
                <h3 className="form-subtitle">EL PATO VA A REPARTIR. ¿TE APUNTAS?</h3>
                
                <p className="form-description">
                  El ritual más salvaje del pato está a punto de empezar en Barcelona.
                  <br />
                  Cajas exclusivas.
                  <br />
                  Maridajes épicos.
                  <br />
                  Platos listos para el horno que no perdonan.
                  <br /><br />
                  Sólo para miembros. Sólo para los que están dentro.
                  <br /><br />
                  Déjanos tu email y código postal y sé de los primeros en probar el delivery más bestia del país.
                </p>
                
                <p className="form-cta">¡¡¡ Apúntate antes de que vuele !!!</p>
              </div>
              
              <form className="registration-form" onSubmit={handleSubmit}>
                <div className="form-section">
                  <div className="form-group">
                    <label>Dirección de correo electrónico</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="escribe tu email aqui..."
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group">
                    <label>Dirección / Código Postal</label>
                    <input
                      type="text"
                      name="address"
                      placeholder="escribe tu direccion aqui..."
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="submit-button">
                  <svg className="submit-icon" width="35" height="35" viewBox="0 0 35 35" fill="none">
                    <path d="M17.5 0C27.165 0 35 7.835 35 17.5S27.165 35 17.5 35 0 27.165 0 17.5 7.835 0 17.5 0z" fill="#fff"/>
                  </svg>
                  <span>QUIERO ENTRAR</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Background Elements */}
        <div className="duck-club-backgrounds">
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/d61cde78117c648b123d6f5bdc057f942a41b234?width=623" 
            alt="Background decoration"
            className="bg-decoration"
          />
        </div>
      </div>
    </div>
  )
}

export default DuckClub
