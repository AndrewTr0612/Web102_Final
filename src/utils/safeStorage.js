/**
 * Safe localStorage wrapper that prevents SSR/hydration errors
 * Checks if window and localStorage are available before accessing
 */

const isBrowser = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

export const safeLocalStorage = {
  getItem: (key) => {
    if (!isBrowser) return null
    try {
      return window.localStorage.getItem(key)
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
      return null
    }
  },

  setItem: (key, value) => {
    if (!isBrowser) return
    try {
      window.localStorage.setItem(key, value)
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error)
    }
  },

  removeItem: (key) => {
    if (!isBrowser) return
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error)
    }
  },

  clear: () => {
    if (!isBrowser) return
    try {
      window.localStorage.clear()
    } catch (error) {
      console.warn('Error clearing localStorage:', error)
    }
  }
}

// Check if we're in a browser environment
export const isClient = () => isBrowser
