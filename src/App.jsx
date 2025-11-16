import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { initializeSettings } from './utils/settings'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import PostDetail from './pages/PostDetail'

function App() {
  // ✅ Initialize settings after React has control (client-side only)
  useEffect(() => {
    initializeSettings()
  }, [])

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen transition-colors duration-300">
          <Navbar />
          <main className="pb-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="/post/:id" element={<PostDetail />} />
            </Routes>
          </main>
          
          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 py-6 mt-12">
            <div className="max-w-2xl mx-auto px-4 text-center">
              <p className="text-sm text-gray-600">
                📚 ComicHub • Made with ❤️ for comic book enthusiasts
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
