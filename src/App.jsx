import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import FAQs from './pages/FAQs'
import WorkHere from './pages/WorkHere'
import DuckClub from './pages/DuckClub'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [modalState, setModalState] = useState({
    duckClub: false,
    workHere: false
  })

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const openModal = (modalType) => {
    setModalState(prev => ({ ...prev, [modalType]: true }))
    closeMenu()
  }

  const closeModal = (modalType) => {
    setModalState(prev => ({ ...prev, [modalType]: false }))
  }

  const closeAllModals = () => {
    setModalState({ duckClub: false, workHere: false })
  }

  return (
    <Router>
      <div className="App">
        <Header onMenuToggle={toggleMenu} />
        <Navigation
          isOpen={isMenuOpen}
          onClose={closeMenu}
          onOpenModal={openModal}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <Home
                onOpenDuckClub={() => openModal('duckClub')}
                onOpenWorkHere={() => openModal('workHere')}
              />
            } />
            <Route path="/collection" element={<Collection />} />
            <Route path="/about" element={<About />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/work" element={
              <WorkHere onOpenModal={() => openModal('workHere')} />
            } />
            <Route path="/duck-club" element={
              <DuckClub onOpenModal={() => openModal('duckClub')} />
            } />
          </Routes>
        </main>

        {/* Modal states will be handled by individual pages */}
      </div>
    </Router>
  )
}

export default App
