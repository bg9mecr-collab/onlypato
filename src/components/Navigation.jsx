import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navigation.css'

const Navigation = ({ isOpen, onClose, onOpenModal }) => {
  const [showLanguages, setShowLanguages] = useState(false)
  const [showLegalPages, setShowLegalPages] = useState(false)

  if (!isOpen) return null

  const toggleLanguages = () => {
    setShowLanguages(!showLanguages)
  }

  const toggleLegalPages = () => {
    setShowLegalPages(!showLegalPages)
  }

  return (
    <div className="navigation-overlay">
      {/* Close button */}
      <div className="close-button-container">
        <div className="close-button-bg">
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/f2c682082d483367f0e6373c1805b4baadebc5c8?width=76"
              alt="Close"
              className="close-icon"
            />
          </button>
        </div>
      </div>

      {/* CTA Button */}
      <Link
        to="/duck-club"
        className="nav-cta-button"
        onClick={onClose}
      >
        <div className="nav-cta-content">
          <span className="nav-cta-text">¡PIDE YA!</span>
        </div>
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/74b0b700c06e9de56585374fff93b137e3794fe7?width=47"
          alt=""
          className="nav-cta-icon"
        />
      </Link>

      {/* Main navigation */}
      <div className="main-navigation">
        <Link to="/" className="nav-link" onClick={onClose}>
          HOME
        </Link>
        <Link to="/collection" className="nav-link" onClick={onClose}>
          COLLECTION
        </Link>
        <Link to="/duck-club" className="nav-link" onClick={onClose}>
          DUCK CLUB
        </Link>
        <Link to="/about" className="nav-link" onClick={onClose}>
          ABOUT US
        </Link>
        <Link to="/work" className="nav-link" onClick={onClose}>
          TRABAJA AQUÍ
        </Link>
        <Link to="/faqs" className="nav-link" onClick={onClose}>
          FAQS
        </Link>
      </div>

      {/* Presskit link */}
      <Link to="/presskit" className="presskit-link" onClick={onClose}>
        PRESSKIT
      </Link>

      {/* Only Pato logo */}
      <div className="nav-logo">
        <div className="nav-logo-bg">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/ef336c3bb39c92300dcfcee2d5b6db2ab43a8708?width=271"
            alt="Only Pato"
            className="nav-logo-image"
          />
        </div>
      </div>

      {/* Social media icons */}
      <div className="social-icons">
        <div className="instagram-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M5.22 0H12.78C15.66 0 18 2.34 18 5.22V12.78C18 14.1644 17.45 15.4922 16.4711 16.4711C15.4922 17.45 14.1644 18 12.78 18H5.22C2.34 18 0 15.66 0 12.78V5.22C0 3.83557 0.549963 2.50784 1.5289 1.5289C2.50784 0.549963 3.83557 0 5.22 0ZM5.04 1.8C4.1807 1.8 3.35659 2.14136 2.74897 2.74897C2.14136 3.35659 1.8 4.1807 1.8 5.04V12.96C1.8 14.751 3.249 16.2 5.04 16.2H12.96C13.8193 16.2 14.6434 15.8586 15.251 15.251C15.8586 14.6434 16.2 13.8193 16.2 12.96V5.04C16.2 3.249 14.751 1.8 12.96 1.8H5.04ZM13.725 3.15C14.0234 3.15 14.3095 3.26853 14.5205 3.47951C14.7315 3.69048 14.85 3.97663 14.85 4.275C14.85 4.57337 14.7315 4.85952 14.5205 5.0705C14.3095 5.28147 14.0234 5.4 13.725 5.4C13.4266 5.4 13.1405 5.28147 12.9295 5.0705C12.7185 4.85952 12.6 4.57337 12.6 4.275C12.6 3.97663 12.7185 3.69048 12.9295 3.47951C13.1405 3.26853 13.4266 3.15 13.725 3.15ZM9 4.5C10.1935 4.5 11.3381 4.97411 12.182 5.81802C13.0259 6.66193 13.5 7.80653 13.5 9C13.5 10.1935 13.0259 11.3381 12.182 12.182C11.3381 13.0259 10.1935 13.5 9 13.5C7.80653 13.5 6.66193 13.0259 5.81802 12.182C4.97411 11.3381 4.5 10.1935 4.5 9C4.5 7.80653 4.97411 6.66193 5.81802 5.81802C6.66193 4.97411 7.80653 4.5 9 4.5ZM9 6.3C8.28392 6.3 7.59716 6.58446 7.09081 7.09081C6.58446 7.59716 6.3 8.28392 6.3 9C6.3 9.71608 6.58446 10.4028 7.09081 10.9092C7.59716 11.4155 8.28392 11.7 9 11.7C9.71608 11.7 10.4028 11.4155 10.9092 10.9092C11.4155 10.4028 11.7 9.71608 11.7 9C11.7 8.28392 11.4155 7.59716 10.9092 7.09081C10.4028 6.58446 9.71608 6.3 9 6.3Z" fill="#FEF7FF"/>
          </svg>
        </div>
        <div className="tiktok-icon">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/62aa8b60be96ecb116ce172852902e4aef35b3a9?width=34"
            alt="TikTok"
            className="social-icon"
          />
        </div>
      </div>

      {/* Language section */}
      <div className="language-section">
        <div className="language-selector">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/a0b12025a64216b85bf5ad02bb3700dd1395acce?width=90"
            alt="LANG"
            className="lang-text"
          />
          <div className="lang-border"></div>
          <svg className="lang-arrow" width="31" height="27" viewBox="0 0 41 41" fill="none">
            <path d="M25.1009 17.4519L13.9479 28.6048L12.3658 27.0227L23.5188 15.8698L13.959 16.5698L14.1569 14.1569L27.8137 13.1569L26.8137 26.8138L24.4009 27.0117L25.1009 17.4519Z" fill="#FEF7FF"/>
          </svg>
        </div>

        {showLanguages && (
          <div className="language-popup">
            <div className="language-options">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/4fd106d449c2eef136d5e579fc872353bbb61f26?width=66" alt="ENG" className="language-option" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/3643f7d9419c80f0504c9a20902c040e57841642?width=56" alt="ESP" className="language-option" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/74d04e56ca4ef86d420fe906987aee18a009dd92?width=62" alt="CAT" className="language-option" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/c4f329781e06e4330c41d0244fb5e08149a9d62f?width=40" alt="PT" className="language-option" />
            </div>
          </div>
        )}
      </div>

      {/* Legal section */}
      <div className="legal-section">
        <span className="legal-label">ASUNTOS LEGALES</span>

        {showLegalPages && (
          <div className="legal-popup">
            <div className="legal-content">
              <span className="legal-title">CANAL ÉTICO</span>
              <span className="legal-title">AVISO LEGAL</span>
              <span className="legal-title">CONDICIONES GENERALES</span>
              <span className="legal-title">POLÍTICA COOKIES</span>
              <span className="legal-title">POLÍTICA DE PRIVACIDAD</span>
              <span className="legal-title">POLÍTICA REDES SOCIALES</span>
              <span className="legal-title">POLÍTICA LOYALTY</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navigation
