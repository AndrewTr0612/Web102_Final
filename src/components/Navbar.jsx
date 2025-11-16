import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getUsername, getUserAvatar, saveUser, signOut } from '../utils/auth'
import { useAuth } from '../contexts/AuthContext'
import Settings from './Settings'
import '../styles/navbar.css'
import '../styles/modal.css'

const Navbar = () => {
  const [showSettings, setShowSettings] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [username, setUsername] = useState('')
  const userMenuRef = useRef(null)
  const settingsButtonRef = useRef(null)
  const location = useLocation()
  const { user, signedIn, refreshAuth, isLoading } = useAuth()

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showUserMenu])

  const handleSignIn = (e) => {
    e.preventDefault()
    if (username.trim()) {
      saveUser(username.trim())
      setShowAuthModal(false)
      setUsername('')
      refreshAuth() // ✅ Use context instead of reload
    }
  }

  const handleSignOut = () => {
    signOut()
    setShowUserMenu(false)
    refreshAuth() // ✅ Use context instead of reload
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            {/* Logo */}
            <div className="navbar-logo-section">
              <Link to="/" className="navbar-logo">
                <span className="navbar-logo-icon">📚</span>
                <span>ComicHub</span>
              </Link>
            </div>

            {/* Navigation Links & Actions */}
            <div className="navbar-actions-section">
              <Link
                to="/"
                className={`navbar-link ${isActive('/') ? 'active' : ''}`}
              >
                Home
              </Link>
              <Link
                to="/create"
                className={`navbar-link ${isActive('/create') ? 'active' : ''}`}
              >
                Create Post
              </Link>
              
              {/* Settings Button */}
              <button
                ref={settingsButtonRef}
                onClick={() => setShowSettings(true)}
                className="navbar-button"
              >
                <span className="text-xl">⚙️</span>
                <span className="hidden sm:inline">Settings</span>
              </button>
              
              {/* User Profile/Auth */}
              {signedIn ? (
                <div className="navbar-user-menu-wrapper" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="navbar-user-button"
                  >
                    <img 
                      src={getUserAvatar()} 
                      alt={getUsername()}
                      className="navbar-user-avatar"
                    />
                    <span className="hidden sm:inline">{getUsername()}</span>
                    <span className="text-sm">▼</span>
                  </button>
                  
                  {showUserMenu && (
                    <div className="navbar-user-dropdown">
                      <div className="navbar-user-info">
                        <p className="navbar-user-name">{getUsername()}</p>
                        <p className="navbar-user-id">{user?.id.substring(0, 20)}...</p>
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="navbar-signout-button"
                      >
                        <span>🚪</span>
                        <span>Sign out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="navbar-signin-button"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {showAuthModal && (
        <div 
          className="modal-overlay"
          onClick={() => setShowAuthModal(false)}
        >
          <div className="modal-container">
            <div 
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowAuthModal(false)}
                className="modal-close-button"
                aria-label="Close"
              >
                ✕
              </button>

              <h2 className="modal-title">Welcome!</h2>
              <p className="modal-description">Choose a username to get started</p>
            
              <form onSubmit={handleSignIn} className="modal-form">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="modal-input"
                  autoFocus
                  required
                />
                <button
                  type="submit"
                  className="modal-submit-button"
                >
                  Continue
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
      
      <Settings 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)}
        buttonRef={settingsButtonRef}
      />
    </>
  )
}

export default Navbar
