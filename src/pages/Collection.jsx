import React from 'react'
import { Link } from 'react-router-dom'
import './Collection.css'

const Collection = () => {
  return (
    <div className="collection-page">
      {/* Header Section */}
      <section className="collection-header">
        <h1 className="collection-main-title">
          LESS INGREDIENTS<br />
          MORE CALITÉ.
        </h1>
      </section>

      {/* More Button */}
      <div className="collection-more-section">
        <svg className="collection-arrow" width="41" height="41" viewBox="0 0 41 41" fill="none">
          <path d="M25.1008 17.4518L13.9478 28.6048L12.3657 27.0227L23.5187 15.8697L13.9589 16.5697L14.1568 14.1569L27.8137 13.1569L26.8136 26.8137L24.4008 27.0116L25.1008 17.4518Z" fill="black"/>
        </svg>

        <div className="more-badge">
          <span className="more-text">MÁS</span>
        </div>
      </div>
    </div>
  )
}

export default Collection
