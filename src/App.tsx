import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ScrollToTop } from './components/ScrollToTop'
import { About } from './pages/About'
import { Chapters } from './pages/Chapters'
import { Contact } from './pages/Contact'
import { CreatePostcard } from './pages/CreatePostcard'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { Support } from './pages/Support'
import { Volunteer } from './pages/Volunteer'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/create" element={<CreatePostcard />} />
          <Route path="/chapters" element={<Chapters />} />
          <Route path="/support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
