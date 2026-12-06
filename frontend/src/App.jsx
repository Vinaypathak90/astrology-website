import Lenis from 'lenis'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ThemeProvider from './context/ThemeProvider'
import AboutPage from './pages/AboutPage'
import BlogPostPage from './pages/BlogPostPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ReikiPage from './pages/ReikiPage'
import TarotPage from './pages/TarotPage'

function SmoothScrollController() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })

    window.__lenis = lenis

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -72 })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
        return
      }
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <SmoothScrollController />
        <div className="flex min-h-screen flex-col bg-alabaster text-ink transition-colors duration-300">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/tarot" element={<TarotPage />} />
              <Route path="/reiki" element={<ReikiPage />} />
              <Route path="/blog/:id" element={<BlogPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}
