import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// ✅ Settings initialization moved to App.jsx useEffect
// This prevents DOM manipulation before React mounts

createRoot(document.getElementById('root')).render(
  <App />
)
