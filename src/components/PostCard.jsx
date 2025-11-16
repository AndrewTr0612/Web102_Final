import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getFlagDetails, getSettings } from '../utils/settings'
import { formatUserId, getUserAvatar } from '../utils/auth'
import '../styles/blog.css'

const PostCard = ({ post }) => {
  // ✅ Initialize with defaults to avoid hydration mismatch
  const [settings, setSettings] = useState({
    colorScheme: 'light',
    showContent: true,
    showImages: true
  })
  
  // ✅ Load settings after mount (client-side only)
  useEffect(() => {
    setSettings(getSettings())
    
    const handleStorageChange = () => {
      setSettings(getSettings())
    }
    
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange)
      window.addEventListener('settingsChanged', handleStorageChange)
    }
    
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('storage', handleStorageChange)
        window.removeEventListener('settingsChanged', handleStorageChange)
      }
    }
  }, [])
  
  const flagDetails = getFlagDetails(post.flag)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now - date) / 1000)
    
    if (diffInSeconds < 3600) return `21 hours ago`
    if (diffInSeconds < 86400 * 5) return `5 days ago`
    if (diffInSeconds < 604800) return `1 week ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  // Get author username from post or fallback
  const authorName = post.author_username || post.author || 'Anonymous'

  return (
    <Link to={`/post/${post.id}`} className="post-card">
      {/* 16:9 Image */}
      <div className="post-card-image-container">
        {settings.showImages && post.image_url ? (
          <img
            src={post.image_url}
            alt={post.title}
            className="post-card-image"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div className="post-card-placeholder" style={{ display: settings.showImages && post.image_url ? 'none' : 'flex' }}>
          📚
        </div>
      </div>

      {/* Content */}
      <div className="post-card-content">
        <h3 className="post-card-title">
          {post.title}
        </h3>

        {settings.showContent && post.content && (
          <p className="post-card-description">
            {post.content}
          </p>
        )}

        {/* Meta Info */}
        <div className="post-card-meta">
          <div className="post-card-author">
            <img 
              src={getUserAvatar(authorName)} 
              alt={authorName}
              className="post-card-avatar"
            />
            <div>
              <div className="post-card-author-name">{authorName}</div>
              <div className="post-card-date">{formatDate(post.created_at)}</div>
            </div>
          </div>

          <div className="post-card-upvotes">
            <span>👍</span>
            <span>{post.upvotes || 0}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PostCard
