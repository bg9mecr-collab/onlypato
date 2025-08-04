import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = ({ onMenuToggle }) => {
  return (
    <>
      <header className="header">
        <button
          className="menu-button"
          onClick={onMenuToggle}
          aria-label="Abrir menú"
        >
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/0d3f70b749d1945c3296cdbf19763c185e0ce5f8?width=76"
            alt="Menu"
            className="menu-icon"
          />
        </button>

        <Link to="/" className="logo-link">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/a11d98ff596325ee88c8b4d0a73257f45f84985f?width=323"
            alt="Only Pato"
            className="logo"
          />
        </Link>

        <Link to="/duck-club" className="cta-button">
          <div className="cta-content">
            <span className="cta-text">¡PIDE YA!</span>
          </div>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/a0c7d812197f48266f2d88c3f43925a8ed9e2691?width=40"
            alt=""
            className="cta-icon"
          />
        </Link>
      </header>

      <div className="header-divider"></div>
    </>
  )
}

export default Header
