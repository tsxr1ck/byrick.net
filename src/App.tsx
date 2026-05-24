import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isSupported = CSS.supports('animation-timeline', 'scroll()')
    if (isSupported) return

    const handleScroll = () => {
      if (!progressRef.current) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const progressPercentage = scrollable > 0 ? scrolled / scrollable : 0
      progressRef.current.style.transform = `scaleX(${progressPercentage})`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <div
      id="scroll-progress"
      ref={progressRef}
      aria-hidden="true"
      className="fixed left-0 top-0 w-full h-[1px] bg-gradient-to-r from-secondary to-accent z-50 origin-left"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}

import { Header } from '@/components/Header'
import Home from '@/pages/Home'
import AboutPage from '@/pages/AboutPage'
import ProjectDetail from '@/pages/ProjectDetail'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main className="max-w-[1024px] mx-auto px-8 py-16 md:py-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
