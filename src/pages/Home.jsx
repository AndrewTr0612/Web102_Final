import React, { useState, useEffect } from 'react'
import { postsService } from '../utils/supabase'
import PostCard from '../components/PostCard'
import Loading from '../components/Loading'
import { POST_FLAGS } from '../utils/settings'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sortBy, setSortBy] = useState('created_at')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFlag, setSelectedFlag] = useState('')
  const [filteredPosts, setFilteredPosts] = useState([])

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    let filtered = [...posts]

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by flag
    if (selectedFlag) {
      filtered = filtered.filter(post => post.flag === selectedFlag)
    }

    // Apply sorting
    if (sortBy === 'upvotes') {
      filtered.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0))
    } else {
      // Sort by date (newest first)
      filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    }

    setFilteredPosts(filtered)
  }, [searchQuery, selectedFlag, posts, sortBy])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const data = await postsService.getAllPosts(sortBy)
      setPosts(data || [])
    } catch (err) {
      setError('Failed to fetch posts')
      console.error('Error fetching posts:', err)
      // Fallback to sample data for demo purposes
      const sampleData = [
        {
          id: 1,
          created_at: "2024-11-16T10:30:00.000000+00:00",
          title: "Batman: The Dark Knight Returns - Best Batman Story Ever?",
          content: "Frank Miller's masterpiece redefined Batman for a new generation. The gritty, dystopian future and an older Bruce Wayne coming out of retirement created one of the most influential comic book stories of all time.",
          image_url: "",
          flag: "Question",
          user_id: "batfan_88",
          upvotes: 45,
          comments: ["Absolutely! Changed comics forever", "Year One is better IMO", "This got me into Batman"]
        },
        {
          id: 2,
          created_at: "2024-11-16T09:15:00.000000+00:00",
          title: "Just finished Saga Volume 1 - I'm blown away!",
          content: "Brian K. Vaughan and Fiona Staples created something truly special. The art, the storytelling, the characters... everything is perfect. If you haven't read Saga yet, what are you waiting for?",
          image_url: "",
          flag: "Review",
          user_id: "comic_reader_42",
          upvotes: 67,
          comments: ["Volume 2 is even better!", "Wait until you get to Volume 4!", "One of the best series ever", "The art is incredible"]
        },
        {
          id: 3,
          created_at: "2024-11-16T08:00:00.000000+00:00",
          title: "Invincible vs The Boys - Which is the better superhero deconstruction?",
          content: "Both comics take a darker, more realistic look at superheroes. Invincible focuses on coming of age and family dynamics, while The Boys is more satirical and violent. Which do you prefer?",
          image_url: "",
          flag: "Discussion",
          user_id: "super_critic",
          upvotes: 34,
          comments: ["Invincible has better character development", "The Boys is more brutal and honest", "Why not both?", "Invincible ending was perfect"]
        },
        {
          id: 4,
          created_at: "2024-11-15T18:20:00.000000+00:00",
          title: "Sandman Season 2 Announced! Which storylines do you want to see?",
          content: "Netflix just announced Season 2 of The Sandman adaptation. Season of Mists? A Game of You? Brief Lives? What arcs are you most excited to see adapted?",
          image_url: "",
          flag: "News",
          user_id: "endless_dreamer",
          upvotes: 89,
          comments: ["Season of Mists please!", "I hope they do Brief Lives justice", "Can't wait for more Death", "Need more Desire"]
        },
        {
          id: 5,
          created_at: "2024-11-15T16:45:00.000000+00:00",
          title: "Watchmen is overrated - change my mind",
          content: "Everyone says Watchmen is the greatest comic ever written, but I found it slow and pretentious. The ending felt rushed and the characters weren't as complex as people claim. Am I missing something?",
          image_url: "",
          flag: "Opinion",
          user_id: "contrarian_view",
          upvotes: 12,
          comments: ["You need to read it again", "It's definitely not for everyone", "The historical context matters", "How dare you!", "I agree actually"]
        },
        {
          id: 6,
          created_at: "2024-11-15T14:30:00.000000+00:00",
          title: "Best Comics for Beginners? Help my friend get started!",
          content: "My friend wants to get into comics but doesn't know where to start. They like sci-fi and character-driven stories. Any recommendations that are easy to jump into?",
          image_url: "",
          flag: "Recommendation",
          user_id: "helpful_reader",
          upvotes: 56,
          comments: ["Start with Saga!", "Ms. Marvel is perfect for beginners", "Paper Girls by Brian K. Vaughan", "Monstress if they like fantasy", "Can't go wrong with Spider-Man"]
        },
        {
          id: 7,
          created_at: "2024-11-15T12:00:00.000000+00:00",
          title: "The art in Monstress is absolutely stunning",
          content: "Sana Takeda's artwork in Monstress is some of the most beautiful I've ever seen in comics. Every panel is a work of art. The world-building combined with the visuals makes this series unforgettable.",
          image_url: "",
          flag: "Review",
          user_id: "art_enthusiast",
          upvotes: 78,
          comments: ["Agreed! Museum quality art", "The detail is insane", "Story is great too!", "My favorite series"]
        },
        {
          id: 8,
          created_at: "2024-11-15T10:15:00.000000+00:00",
          title: "Why don't more people read indie comics?",
          content: "Marvel and DC dominate the conversation, but there are so many amazing indie comics out there. Image, Dark Horse, and smaller publishers put out incredible work. What are your favorite indie titles?",
          image_url: "",
          flag: "Discussion",
          user_id: "indie_advocate",
          upvotes: 41,
          comments: ["Agreed! Something is Killing the Children is amazing", "Indie comics are where the real creativity is", "They're harder to find", "The Walking Dead proved indies can be huge"]
        }
      ]
      setPosts(sampleData)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      try {
        const results = await postsService.searchPosts(searchQuery)
        setFilteredPosts(results || [])
      } catch (err) {
        console.error('Search error:', err)
      }
    }
  }

  if (loading) {
    return <Loading message="Loading posts..." />
  }

  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <div className="home-header">
        <h1 className="home-title">📚 ComicHub Blog</h1>
        <p className="home-subtitle">
          Discover amazing comic book stories, reviews, and discussions from fans around the world
        </p>
      </div>

      {/* Sort Controls */}
      <div style={{ padding: '0 2rem' }}>
        <div className="sort-controls">
          <button
            onClick={() => {
              setSelectedFlag('')
              setSortBy('created_at')
            }}
            className={`sort-button ${!selectedFlag && sortBy === 'created_at' ? 'active' : ''}`}
          >
            🕒 Newest
          </button>
          <button
            onClick={() => {
              setSelectedFlag('')
              setSortBy('upvotes')
            }}
            className={`sort-button ${!selectedFlag && sortBy === 'upvotes' ? 'active' : ''}`}
          >
            🔥 Most Popular
          </button>
        </div>
      </div>

      {/* Posts Grid - Blog Style */}
      <div className="post-card-grid">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem', background: 'white', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📭</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#1a202c' }}>
              No posts yet
            </h3>
            <p style={{ fontSize: '1.1rem', color: '#4a5568', marginBottom: '1.5rem' }}>
              Be the first to share a comic book review!
            </p>
            <button
              onClick={() => window.location.href = '/create'}
              style={{
                padding: '0.75rem 2rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '0.75rem',
                fontWeight: 700,
                fontSize: '1.05rem',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}
            >
              ✍️ Create First Post
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home