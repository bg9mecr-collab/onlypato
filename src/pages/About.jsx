import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="page-container">
        {/* Header Section */}
        <section className="about-header">
          <h1 className="about-main-title">
            SABOR, RITUAL<br />
            & EXPERIENCE.
          </h1>
          
          <div className="about-subtitle">
            PATO, CARÁCTER Y MARCA. O DICHO DE OTRA FORMA: GASTRONOMÍA, ACTITUD Y ESTILO. TODO LO QUE SOMOS GIRA ALREDEDOR DE ESTOS TRES MOTORES.
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="philosophy-section">
          <div className="philosophy-content">
            <p>
              Only PATO es el primer concepto gastronómico monográfico de Europa especializado exclusivamente en pato.
            </p>
            <p>
              Convertimos esta ave noble en experiencias gastronómicas intensas, creativas y memorables.
            </p>
            <p>
              Nacido en Barcelona, fusionamos alta cocina, delivery premium, maridajes de autor y un club privado —el Duck Club— para quienes buscan algo realmente diferente.
            </p>
            <p>
              Trabajamos con el legendario pato Silverhill irlandés, técnicas de fuego, maduración, fondos potentes y presentaciones que sorprenden.
            </p>
            <p>
              Todo con una narrativa de marca cuidada al milímetro: desde el packaging ecológico hasta el diseño de nuestros rituales gastronómicos.
            </p>
            <p>
              Only PATO no es un restaurante. Es una firma. Una manera de comer, de celebrar, de romper la rutina. Una marca con actitud que convierte el pato en una salida de la rutina, la entrada del universo propio del pato.
            </p>
          </div>
        </section>

        {/* Origin Section */}
        <section className="origin-section">
          <h2 className="origin-title">ORIGEN & FILOSOFÍA</h2>
          
          <div className="origin-content">
            <p className="origin-intro">
              Nacimos en un viaje a Japón.<br />
              Aprendimos que la especialización es poder.<br />
              Por eso hacemos una sola cosa:<br />
              <strong>Pato</strong><br />
              Pero lo llevamos al límite.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <div className="values-content">
            <h3 className="values-subtitle">No hacemos fast food.</h3>
            <h3 className="values-subtitle">Hacemos food with soul.</h3>
            <h3 className="values-subtitle">Técnica, diseño, visión.</h3>
            <h3 className="values-subtitle">Y lo mejor…</h3>
            <h3 className="values-subtitle">Esto acaba de empezar.</h3>
          </div>
        </section>

        {/* Duck Club CTA */}
        <section className="about-duck-club">
          <div className="duck-club-question">
            ¿Te unes al culto del pato?
          </div>
          
          <Link to="/duck-club" className="about-duck-btn">
            <span>ÚNETE AL DUCK CLUB</span>
          </Link>
        </section>
      </div>
    </div>
  )
}

export default About
