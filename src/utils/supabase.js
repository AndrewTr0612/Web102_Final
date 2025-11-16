import { createClient } from '@supabase/supabase-js'

// Replace with your Supabase project URL and anon key
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'your-supabase-url'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database operations for posts
export const postsService = {
  // Get all posts with optional sorting
  async getAllPosts(sortBy = 'created_at') {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order(sortBy, { ascending: false })
    
    if (error) {
      console.error('Supabase Error:', error.message)
      console.error('Error Details:', error)
      throw error
    }
    return data
  },

  // Get a single post by ID
  async getPost(id) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Create a new post
  async createPost(post) {
    const { data, error } = await supabase
      .from('posts')
      .insert([{
        title: post.title,
        content: post.content || '',
        image_url: post.image_url || '',
        video_url: post.video_url || '',
        flag: post.flag || '',
        user_id: post.user_id,
        secret_key: post.secret_key || '',
        repost_id: post.repost_id || null,
        upvotes: 0,
        comments: []
      }])
      .select()
      .single()
    
    if (error) {
      console.error('Supabase Error:', error.message)
      console.error('Error Details:', error)
      throw error
    }
    return data
  },

  // Update a post
  async updatePost(id, updates) {
    if (!supabase) {
      // Update in sample data for demo mode
      const index = samplePosts.findIndex(p => p.id === parseInt(id))
      if (index !== -1) {
        samplePosts[index] = { ...samplePosts[index], ...updates }
        return samplePosts[index]
      }
      throw new Error('Post not found')
    }

    const { data, error } = await supabase
      .from('posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Delete a post
  async deletePost(id) {
    if (!supabase) {
      // Remove from sample data for demo mode
      const index = samplePosts.findIndex(p => p.id === parseInt(id))
      if (index !== -1) {
        samplePosts.splice(index, 1)
      }
      return
    }

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Upvote a post
  async upvotePost(id) {
    if (!supabase) {
      // Update upvotes in sample data for demo mode
      const post = samplePosts.find(p => p.id === parseInt(id))
      if (post) {
        post.upvotes += 1
        return post
      }
      throw new Error('Post not found')
    }

    const { data: post } = await supabase
      .from('posts')
      .select('upvotes')
      .eq('id', id)
      .single()
    
    const { data, error } = await supabase
      .from('posts')
      .update({ upvotes: post.upvotes + 1 })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Add a comment to a post
  async addComment(id, comment) {
    if (!supabase) {
      // Add comment in sample data for demo mode
      const post = samplePosts.find(p => p.id === parseInt(id))
      if (post) {
        post.comments = [...(post.comments || []), comment]
        return post
      }
      throw new Error('Post not found')
    }

    const { data: post } = await supabase
      .from('posts')
      .select('comments')
      .eq('id', id)
      .single()
    
    const updatedComments = [...(post.comments || []), comment]
    
    const { data, error } = await supabase
      .from('posts')
      .update({ comments: updatedComments })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Search posts by title
  async searchPosts(query) {
    if (!supabase) {
      // Search in sample data for demo mode
      return samplePosts.filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase())
      ).sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    }

    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .ilike('title', `%${query}%`)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Get posts by flag
  async getPostsByFlag(flag) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('flag', flag)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Supabase Error:', error.message)
      throw error
    }
    return data
  },

  // Upload image to Supabase Storage
  async uploadImage(file, userId) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}-${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    const { data, error } = await supabase.storage
      .from('post-images')
      .upload(filePath, file)

    if (error) {
      console.error('Upload Error:', error)
      throw error
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('post-images')
      .getPublicUrl(filePath)

    return publicUrl
  },

  // Delete comment from post
  async deleteComment(postId, commentIndex, secretKey) {
    const { data: post } = await supabase
      .from('posts')
      .select('comments, secret_key')
      .eq('id', postId)
      .single()

    if (post.secret_key !== secretKey) {
      throw new Error('Invalid secret key')
    }

    const updatedComments = [...post.comments]
    updatedComments.splice(commentIndex, 1)

    const { data, error } = await supabase
      .from('posts')
      .update({ comments: updatedComments })
      .eq('id', postId)
      .select()
      .single()

    if (error) throw error
    return data
  }
}