// User authentication and management utilities
import { safeLocalStorage } from './safeStorage'

// Generate a random user ID
export const generateUserId = () => {
  const timestamp = Date.now().toString(36)
  const randomStr = Math.random().toString(36).substring(2, 9)
  return `user-${timestamp}-${randomStr}`
}

// Generate a random secret key for posts
export const generateSecretKey = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

// Get current user from localStorage (safe for SSR)
export const getCurrentUser = () => {
  const userStr = safeLocalStorage.getItem('currentUser')
  if (userStr) {
    try {
      return JSON.parse(userStr)
    } catch (e) {
      console.warn('Error parsing user data:', e)
      return null
    }
  }
  return null
}

// Save user to localStorage (safe for SSR)
export const saveUser = (username, avatar = null) => {
  const user = {
    id: generateUserId(),
    username,
    avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
    createdAt: new Date().toISOString()
  }
  safeLocalStorage.setItem('currentUser', JSON.stringify(user))
  return user
}

// Sign out (safe for SSR)
export const signOut = () => {
  safeLocalStorage.removeItem('currentUser')
}

// Check if user is signed in
export const isSignedIn = () => {
  return getCurrentUser() !== null
}

// Get or create user ID from localStorage (backward compatibility, safe for SSR)
export const getUserId = () => {
  const user = getCurrentUser()
  if (user) {
    return user.id
  }
  // Fallback for old system
  let userId = safeLocalStorage.getItem('userId')
  if (!userId) {
    userId = generateUserId()
    safeLocalStorage.setItem('userId', userId)
  }
  return userId
}

// Get username for display
export const getUsername = () => {
  const user = getCurrentUser()
  return user ? user.username : 'Guest'
}

// Get user avatar
export const getUserAvatar = () => {
  const user = getCurrentUser()
  return user ? user.avatar : `https://api.dicebear.com/7.x/avataaars/svg?seed=guest`
}

// Check if user owns a post
export const canModifyPost = (post, secretKey) => {
  const userId = getUserId()
  
  // If post has a secret key, verify it
  if (post.secret_key && secretKey) {
    return post.secret_key === secretKey
  }
  
  // Otherwise check user ID
  return post.user_id === userId
}

// Format user ID for display (shorten it)
export const formatUserId = (userId) => {
  if (!userId) return 'Anonymous'
  // Try to get username first
  const user = getCurrentUser()
  if (user && user.id === userId) {
    return user.username
  }
  return userId.length > 20 ? userId.substring(0, 15) + '...' : userId
}

// Verify secret key
export const verifySecretKey = (postSecretKey, inputSecretKey) => {
  return postSecretKey === inputSecretKey
}
