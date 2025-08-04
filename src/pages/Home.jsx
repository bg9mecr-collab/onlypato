import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import DuckClubModal from '../components/DuckClubModal'
import WorkHereModal from '../components/WorkHereModal'
import './Home.css'

const Home = ({ onOpenDuckClub, onOpenWorkHere }) => {
  const [showDuckClubModal, setShowDuckClubModal] = useState(false)
  const [showWorkHereModal, setShowWorkHereModal] = useState(false)

  return (
    <div className="home-page">
      {/* Hero Section - Blurred background image */}
      <section className="hero-section">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/f0ddc96b7033e4510db532f812cc84f920126483?width=892"
          alt="Repeat group background"
          className="hero-background"
        />
      </section>

      {/* Featured Dish Section */}
      <section className="featured-dish-section">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/8fd07030c0cad3afb692486d0a1b3df9df0f462b?width=326"
          alt="Featured dish"
          className="featured-dish-image"
        />

        <div className="featured-dish-content">
          <div className="featured-dish-label">
            Muslo Confitado
          </div>

          <svg className="featured-arrow" width="41" height="42" viewBox="0 0 41 42" fill="none">
            <path d="M17.6567 15.6758L27.7952 27.7583L26.0812 29.1965L15.9427 17.114L15.8069 26.6984L13.4204 26.291L13.6145 12.5989L27.1322 14.7854L27.1191 17.2063L17.6567 15.6758Z" fill="black"/>
          </svg>
        </div>
      </section>

      {/* Collection Section */}
      <section className="collection-section">
        <div className="collection-subtitle">
          AQUÍ TIENES NUESTRO MENÚ
        </div>

        <h1 className="collection-title">COLLECTION</h1>

        <div className="menu-description">
          PATO PEKÍN/ BOMBA de BARCELONA/ MUSLO CONFITADO / GYOZAS si, de PATO/ CROQUETAS GOUDA y MIEL/ ALITAS/ ENCURTIDOS y ENSALADA/ CHESECAKE VASCO/ TRUFAS DEL PATO
        </div>
      </section>

      {/* Duck Club Section */}
      <section className="duck-club-section">
        <div className="duck-club-background">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/d61cde78117c648b123d6f5bdc057f942a41b234?width=623"
            alt="Duck Club background"
            className="duck-club-bg-image"
          />
        </div>

        <div className="duck-club-content">
          <button
            className="duck-club-subscribe-btn"
            onClick={() => setShowDuckClubModal(true)}
          >
            <div className="subscribe-btn-content">
              <span className="subscribe-text">SUBSCRIBIR-SE</span>
            </div>
          </button>

          <h2 className="duck-club-title">Duck Club.</h2>

          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/307f0d23d9232792d295c227d87f758a908da235?width=247"
            alt="Duck product"
            className="duck-club-product"
          />
        </div>
      </section>

      {/* About Us Preview Section */}
      <section className="about-preview-section">
        <svg className="about-arrow" width="25" height="32" viewBox="0 0 25 32" fill="none">
          <path d="M12.1447 13.5425L2.12074 21.9536L1.07036 20.7018L11.0943 12.2907L3.54264 12.6545L3.98061 10.7938L14.7687 10.2741L12.3836 20.8081L10.4751 20.9163L12.1447 13.5425Z" fill="black"/>
        </svg>

        <div className="social-handle">@PATO.ONLY</div>

        <div className="about-description">
          GOURMET & EXCLUSIVE DUCKESTO ES ONLY PATO.
        </div>

        <h2 className="about-title">ABOUT US</h2>

        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/8bd56d04218671fd1ed3b69becfb94fcb0002841?width=1136"
          alt="About us visual"
          className="about-background-image"
        />
      </section>

      {/* FAQs Section */}
      <section className="faqs-section">
        <div className="faqs-sidebar">
          <div className="faqs-sidebar-bg"></div>
          <h2 className="faqs-title">FAQS</h2>
        </div>

        <svg className="faqs-arrow" width="58" height="59" viewBox="0 0 58 59" fill="none">
          <path d="M35.009 24.6636L20.5866 41.8515L18.1484 39.8056L32.5708 22.6177L19.1102 24.795L19.0915 21.3511L38.321 18.2408L38.5971 37.7182L35.2023 38.2978L35.009 24.6636Z" fill="black"/>
        </svg>

        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/68f745ec8fce950e81d37dab61d43440de60539e?width=880"
          alt="FAQs background"
          className="faqs-background-image"
        />
      </section>

      {/* Modals */}
      <DuckClubModal
        isOpen={showDuckClubModal}
        onClose={() => setShowDuckClubModal(false)}
      />
      <WorkHereModal
        isOpen={showWorkHereModal}
        onClose={() => setShowWorkHereModal(false)}
      />
    </div>
  )
}

export default Home
