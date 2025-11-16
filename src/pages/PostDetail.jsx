import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { postsService } from '../utils/supabase'
import { getUserId, canModifyPost, formatUserId } from '../utils/auth'
import { getFlagDetails, POST_FLAGS } from '../utils/settings'
import Loading from '../components/Loading'

const PostDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [repostedPost, setRepostedPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [newComment, setNewComment] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [secretKey, setSecretKey] = useState('')
  const [showSecretInput, setShowSecretInput] = useState(false)
  const [editForm, setEditForm] = useState({
    title: '',
    content: '',
    image_url: '',
    video_url: '',
    flag: ''
  })

  useEffect(() => {
    fetchPost()
  }, [id])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const data = await postsService.getPost(id)
      setPost(data)
      setEditForm({
        title: data.title,
        content: data.content || '',
        image_url: data.image_url || '',
        video_url: data.video_url || '',
        flag: data.flag || ''
      })

      // Fetch reposted post if it exists
      if (data.repost_id) {
        try {
          const repostedData = await postsService.getPost(data.repost_id)
          setRepostedPost(repostedData)
        } catch (err) {
          console.error('Failed to fetch reposted post:', err)
        }
      }
    } catch (err) {
      setError('Post not found')
      console.error('Error fetching post:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpvote = async () => {
    try {
      const updatedPost = await postsService.upvotePost(id)
      setPost(updatedPost)
    } catch (err) {
      setPost(prev => ({
        ...prev,
        upvotes: prev.upvotes + 1
      }))
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    try {
      const updatedPost = await postsService.addComment(id, newComment)
      setPost(updatedPost)
      setNewComment('')
    } catch (err) {
      setPost(prev => ({
        ...prev,
        comments: [...(prev.comments || []), newComment]
      }))
      setNewComment('')
    }
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    
    if (!canModifyPost(post, secretKey)) {
      setError('Invalid secret key or you don\'t have permission to edit this post')
      setShowSecretInput(true)
      return
    }

    try {
      const updatedPost = await postsService.updatePost(id, editForm)
      setPost(updatedPost)
      setIsEditing(false)
      setSecretKey('')
      setShowSecretInput(false)
    } catch (err) {
      setError('Failed to update post')
      console.error('Error updating post:', err)
    }
  }

  const handleDelete = async () => {
    if (!canModifyPost(post, secretKey)) {
      setError('Invalid secret key or you don\'t have permission to delete this post')
      setShowSecretInput(true)
      return
    }

    if (window.confirm('Are you sure you want to delete this post? This cannot be undone.')) {
      try {
        await postsService.deletePost(id)
        navigate('/')
      } catch (err) {
        setError('Failed to delete post')
        console.error('Error deleting post:', err)
      }
    }
  }

  const handleRepost = () => {
    navigate(`/create?repost=${id}`)
  }

  const extractVideoId = (url) => {
    if (!url) return null
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)
    if (youtubeMatch) return { type: 'youtube', id: youtubeMatch[1] }
    
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/)
    if (vimeoMatch) return { type: 'vimeo', id: vimeoMatch[1] }
    
    return null
  }

  const renderVideo = (url) => {
    const video = extractVideoId(url)
    if (!video) return null

    if (video.type === 'youtube') {
      return (
        <iframe
          className="w-full aspect-video rounded-lg"
          src={`https://www.youtube.com/embed/${video.id}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }

    if (video.type === 'vimeo') {
      return (
        <iframe
          className="w-full aspect-video rounded-lg"
          src={`https://player.vimeo.com/video/${video.id}`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return <Loading message="Loading post..." />
  }

  if (error && !post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
        <Link to="/" className="mt-4 text-blue-600 hover:underline">
          ← Back to Home
        </Link>
      </div>
    )
  }

  const flagDetails = getFlagDetails(post.flag)

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-6 font-medium">
          ← Back to Home
        </Link>

        <div className="bg-white rounded-lg shadow">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 mx-6 mt-6">
            {error}
          </div>
        )}

        {/* Secret Key Input */}
        {showSecretInput && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-xl mb-4 mx-6 mt-6">
            <p className="mb-2 font-medium">This post requires a secret key to edit or delete.</p>
            <input
              type="password"
              placeholder="Enter secret key..."
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
        )}

        <article className="p-6">
          {isEditing ? (
            <form onSubmit={handleEdit} className="space-y-4">
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                className="w-full text-2xl font-bold border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:border-black"
                required
              />
              <select
                value={editForm.flag}
                onChange={(e) => setEditForm({...editForm, flag: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
              >
                {POST_FLAGS.map((flag) => (
                  <option key={flag.value} value={flag.value}>
                    {flag.icon} {flag.label}
                  </option>
                ))}
              </select>
              <textarea
                value={editForm.content}
                onChange={(e) => setEditForm({...editForm, content: e.target.value})}
                rows={8}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Content..."
              />
              <input
                type="url"
                value={editForm.image_url}
                onChange={(e) => setEditForm({...editForm, image_url: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Image URL..."
              />
              <input
                type="url"
                value={editForm.video_url}
                onChange={(e) => setEditForm({...editForm, video_url: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Video URL..."
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 font-semibold"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false)
                    setShowSecretInput(false)
                  }}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <header className="mb-4">
                {/* Flag Badge */}
                {post.flag && (
                  <div className="mb-2">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      flagDetails.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                      flagDetails.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                      flagDetails.color === 'green' ? 'bg-green-100 text-green-800' :
                      flagDetails.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                      flagDetails.color === 'red' ? 'bg-red-100 text-red-800' :
                      flagDetails.color === 'indigo' ? 'bg-indigo-100 text-indigo-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {flagDetails.icon} {flagDetails.label}
                    </span>
                  </div>
                )}

                <h1 className="text-2xl font-bold text-gray-900 mb-3">
                  {post.title}
                </h1>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <span>👤 {formatUserId(post.user_id)}</span>
                    <span>•</span>
                    <span>{formatDate(post.created_at)}</span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setIsEditing(true)
                        if (post.secret_key) setShowSecretInput(true)
                      }}
                      className="text-gray-600 hover:text-black"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (post.secret_key && !secretKey) {
                          setShowSecretInput(true)
                        } else {
                          handleDelete()
                        }
                      }}
                      className="text-red-600 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </header>

              {/* Reposted Post Reference */}
              {repostedPost && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-xs text-gray-600 mb-2">
                    🔄 Reposted from:
                  </div>
                  <Link to={`/post/${repostedPost.id}`} className="block hover:bg-gray-100 rounded-lg p-2">
                    <h3 className="font-semibold text-sm mb-1">{repostedPost.title}</h3>
                    {repostedPost.content && (
                      <p className="text-xs text-gray-600 line-clamp-2">{repostedPost.content}</p>
                    )}
                  </Link>
                </div>
              )}

              {/* Video */}
              {post.video_url && (
                <div className="mb-4">
                  {renderVideo(post.video_url)}
                </div>
              )}

              {/* Image */}
              {post.image_url && (
                <div className="mb-4">
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="max-w-full h-auto rounded-lg"
                  />
                </div>
              )}

              {/* Content */}
              {post.content && (
                <div className="mb-6">
                  <p className="text-gray-900 text-base leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-6 py-4">
                <button
                  onClick={handleUpvote}
                  className="flex items-center gap-2 text-gray-700 hover:text-black font-medium"
                >
                  ❤️ {post.upvotes}
                </button>
                <span className="text-gray-700">
                  💬 {post.comments?.length || 0}
                </span>
                <button
                  onClick={handleRepost}
                  className="text-gray-700 hover:text-black"
                >
                  🔄
                </button>
              </div>
            </>
          )}
        </article>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow p-6 mt-6">
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Comments</h2>
          
          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-6">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black resize-none"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="mt-2 px-6 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Post
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {post.comments && post.comments.length > 0 ? (
              post.comments.map((comment, index) => (
                <div key={index} className="border-b border-gray-200 pb-3">
                  <p className="text-gray-900">{comment}</p>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-8 text-sm">
                No comments yet. Be the first to comment!
              </div>
            )}
          </div>
        </section>
        </div>
      </div>
    </div>
  )
}

export default PostDetail
