import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { postsService } from '../utils/supabase'
import { getUserId, generateSecretKey } from '../utils/auth'
import { POST_FLAGS } from '../utils/settings'
import Loading from '../components/Loading'

const CreatePost = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const repostId = searchParams.get('repost')
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    video_url: '',
    flag: '',
    secret_key: '',
    repost_id: repostId || ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [uploading, setUploading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image file must be less than 5MB')
        return
      }

      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
      setError(null)
    }
  }

  const generateKey = () => {
    const key = generateSecretKey()
    setFormData(prev => ({ ...prev, secret_key: key }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      setError('Title is required')
      return
    }

    setLoading(true)
    setError(null)

    try {
      let imageUrl = formData.image_url

      // Upload image file if provided
      if (imageFile) {
        setUploading(true)
        try {
          imageUrl = await postsService.uploadImage(imageFile, getUserId())
        } catch (uploadError) {
          console.error('Image upload failed:', uploadError)
          setError('Image upload failed. Continuing without image.')
          imageUrl = ''
        }
        setUploading(false)
      }

      const postData = {
        ...formData,
        image_url: imageUrl,
        user_id: getUserId()
      }

      await postsService.createPost(postData)
      navigate('/')
    } catch (err) {
      setError('Failed to create post. Please try again.')
      console.error('Error creating post:', err)
    } finally {
      setLoading(false)
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            ✏️ Create New Post
          </h1>
        </div>

        {uploading && <Loading message="Uploading image..." />}

        <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">
              ⚠️ {error}
            </div>
          )}

          {repostId && (
            <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-xl mb-4">
              🔄 Reposting from Post #{repostId}
            </div>
          )}
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="What's your comic recommendation?"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
            />
          </div>

          {/* Post Type */}
          <div>
            <label htmlFor="flag" className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              id="flag"
              name="flag"
              value={formData.flag}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black bg-white"
            >
              {POST_FLAGS.map((flag) => (
                <option key={flag.value} value={flag.value}>
                  {flag.icon} {flag.label}
                </option>
              ))}
            </select>
          </div>

          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Content
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows={8}
              placeholder="Share your thoughts..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black resize-none"
            />
          </div>

          {/* Upload Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📸 Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer"
            />
            {imagePreview && (
              <div className="mt-3">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-w-full max-h-64 rounded-lg border border-gray-200"
                />
              </div>
            )}
            <p className="mt-1 text-xs text-gray-500">Max 5MB</p>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-2">
              🔗 Image URL
            </label>
            <input
              type="url"
              id="image_url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              disabled={!!imageFile}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* Video URL */}
          <div>
            <label htmlFor="video_url" className="block text-sm font-medium text-gray-700 mb-2">
              🎥 Video URL
            </label>
            <input
              type="url"
              id="video_url"
              name="video_url"
              value={formData.video_url}
              onChange={handleChange}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
            />
          </div>

          {/* Secret Key */}
          <div className="border-t border-gray-200 pt-4">
            <label htmlFor="secret_key" className="block text-sm font-medium text-gray-700 mb-2">
              🔐 Secret Key (Optional)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="secret_key"
                name="secret_key"
                value={formData.secret_key}
                onChange={handleChange}
                placeholder="Generate or enter key..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black font-mono text-sm"
              />
              <button
                type="button"
                onClick={generateKey}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
              >
                Generate
              </button>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Save this to edit/delete your post later
            </p>
          </div>

          {/* Repost ID */}
          {!repostId && (
            <div>
              <label htmlFor="repost_id" className="block text-sm font-medium text-gray-700 mb-2">
                🔄 Repost ID (Optional)
              </label>
              <input
                type="number"
                id="repost_id"
                name="repost_id"
                value={formData.repost_id}
                onChange={handleChange}
                placeholder="Enter post ID..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading || uploading}
              className="flex-1 bg-teal-500 text-white py-3 px-6 rounded-lg hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {loading ? 'Creating...' : uploading ? 'Uploading...' : 'Post'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePost