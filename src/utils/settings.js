// User settings management
import { safeLocalStorage, isClient } from './safeStorage'

const DEFAULT_SETTINGS = {
  colorScheme: 'light',
  showContent: true,
  showImages: false  // Hide images by default to show titles first
}

// Get settings from localStorage (safe for SSR)
export const getSettings = () => {
  const stored = safeLocalStorage.getItem('userSettings')
  if (stored) {
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) }
    } catch (e) {
      console.warn('Error parsing settings:', e)
      return DEFAULT_SETTINGS
    }
  }
  return DEFAULT_SETTINGS
}

// Save settings to localStorage (safe for SSR)
export const saveSettings = (settings) => {
  safeLocalStorage.setItem('userSettings', JSON.stringify(settings))
  applyColorScheme(settings.colorScheme)
}

// Apply color scheme to document (safe for SSR)
export const applyColorScheme = (scheme) => {
  if (isClient() && document.documentElement) {
    document.documentElement.setAttribute('data-theme', scheme)
  }
}

// Initialize settings on app load
export const initializeSettings = () => {
  const settings = getSettings()
  applyColorScheme(settings.colorScheme)
  return settings
}

// Color scheme options
export const COLOR_SCHEMES = [
  { value: 'light', label: 'Light', colors: 'bg-white text-gray-900' },
  { value: 'dark', label: 'Dark', colors: 'bg-gray-900 text-white' },
  { value: 'blue', label: 'Blue', colors: 'bg-blue-50 text-blue-900' },
  { value: 'green', label: 'Green', colors: 'bg-green-50 text-green-900' },
  { value: 'purple', label: 'Purple', colors: 'bg-purple-50 text-purple-900' }
]

// Post flags
export const POST_FLAGS = [
  { value: '', label: 'None', icon: '📝', color: 'gray' },
  { value: 'Question', label: 'Question', icon: '❓', color: 'blue' },
  { value: 'Opinion', label: 'Opinion', icon: '💭', color: 'purple' },
  { value: 'Discussion', label: 'Discussion', icon: '💬', color: 'green' },
  { value: 'Review', label: 'Review', icon: '⭐', color: 'yellow' },
  { value: 'News', label: 'News', icon: '📰', color: 'red' },
  { value: 'Recommendation', label: 'Recommendation', icon: '👍', color: 'indigo' }
]

// Get flag details
export const getFlagDetails = (flag) => {
  return POST_FLAGS.find(f => f.value === flag) || POST_FLAGS[0]
}
