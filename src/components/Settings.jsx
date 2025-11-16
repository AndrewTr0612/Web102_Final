import React, { useState, useEffect } from 'react'
import { getSettings, saveSettings, COLOR_SCHEMES } from '../utils/settings'
import '../styles/settings.css'

const Settings = ({ isOpen, onClose, buttonRef }) => {
  const [settings, setSettings] = useState(getSettings())

  const handleChange = (key, value) => {
    const newSettings = { ...settings, [key]: value }
    setSettings(newSettings)
    saveSettings(newSettings)
    // Dispatch event to notify other components
    window.dispatchEvent(new Event('settingsChanged'))
  }

  if (!isOpen) return null

  // Determine if dark theme
  const isDark = settings.colorScheme === 'dark'

  return (
    <div 
      className="settings-overlay"
      onClick={onClose}
    >
      <div className="settings-container">
        <div 
          className={`settings-panel ${isDark ? 'theme-dark' : 'theme-light'}`}
          onClick={(e) => e.stopPropagation()}
        >
        {/* Header */}
        <div className="settings-header">
          <div className="settings-header-content">
            <h2 className="settings-title">
              <span>⚙️</span>
              <span>SETTINGS</span>
            </h2>
            <button
              onClick={onClose}
              className="settings-close-button"
              aria-label="Close settings"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="settings-content">
          {/* Color Scheme */}
          <div className="settings-section">
            <h3 className="settings-section-title">
              🎨 <span>Theme</span>
            </h3>
            <div className="settings-theme-grid">
              {COLOR_SCHEMES.map(scheme => (
                <button
                  key={scheme.value}
                  onClick={() => handleChange('colorScheme', scheme.value)}
                  className={`settings-theme-button ${
                    settings.colorScheme === scheme.value
                      ? 'selected'
                      : isDark ? 'theme-dark' : 'theme-light'
                  }`}
                >
                  {scheme.label}
                </button>
              ))}
            </div>
          </div>

          {/* Display Options */}
          <div className="settings-section">
            <h3 className="settings-section-title">
              👁️ <span>Display</span>
            </h3>

            {/* Show Content */}
            <div className={`settings-toggle-item ${isDark ? 'theme-dark' : 'theme-light'}`}>
              <div className="settings-toggle-info">
                <div className="settings-toggle-label">Post Content</div>
                <div className={`settings-toggle-description ${isDark ? 'theme-dark' : 'theme-light'}`}>
                  Show descriptions
                </div>
              </div>
              <button
                onClick={() => handleChange('showContent', !settings.showContent)}
                className={`settings-toggle-switch ${
                  settings.showContent ? 'active' : `inactive ${isDark ? 'theme-dark' : 'theme-light'}`
                }`}
                aria-label="Toggle content visibility"
              >
                <span className={`settings-toggle-knob ${settings.showContent ? 'active' : 'inactive'}`} />
              </button>
            </div>

            {/* Show Images */}
            <div className={`settings-toggle-item ${isDark ? 'theme-dark' : 'theme-light'}`}>
              <div className="settings-toggle-info">
                <div className="settings-toggle-label">Post Images</div>
                <div className={`settings-toggle-description ${isDark ? 'theme-dark' : 'theme-light'}`}>
                  Show pictures
                </div>
              </div>
              <button
                onClick={() => handleChange('showImages', !settings.showImages)}
                className={`settings-toggle-switch ${
                  settings.showImages ? 'active' : `inactive ${isDark ? 'theme-dark' : 'theme-light'}`
                }`}
                aria-label="Toggle images visibility"
              >
                <span className={`settings-toggle-knob ${settings.showImages ? 'active' : 'inactive'}`} />
              </button>
            </div>
          </div>
        </div>

          {/* Footer */}
          <div className={`settings-footer ${isDark ? 'theme-dark' : 'theme-light'}`}>
            <button
              onClick={onClose}
              className="settings-done-button"
            >
              ✓ Done
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
