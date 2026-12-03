<<<<<<< HEAD
import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
=======
import { useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
import Skills from './components/Skills.jsx'
import Project from './components/Project.jsx'
import Education from './components/Education.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
<<<<<<< HEAD

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem('chetan-portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // Storage may be unavailable; fall back to the operating-system preference.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [hasManualTheme, setHasManualTheme] = useState(() => {
    try { return Boolean(window.localStorage.getItem('chetan-portfolio-theme')) } catch { return false }
  })

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!media) return
    const syncWithSystem = () => {
      if (!hasManualTheme) setTheme(media.matches ? 'dark' : 'light')
    }
    media.addEventListener?.('change', syncWithSystem)
    return () => media.removeEventListener?.('change', syncWithSystem)
  }, [hasManualTheme])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#080808' : '#f8f4f2')
    try {
      if (hasManualTheme) window.localStorage.setItem('chetan-portfolio-theme', theme)
      else window.localStorage.removeItem('chetan-portfolio-theme')
    } catch {
      // The theme still works for the current session if storage is unavailable.
    }
  }, [theme, hasManualTheme])

=======
import StarBackground from './components/StarBackground.jsx'

function App() {
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

<<<<<<< HEAD
  const toggleTheme = () => { setHasManualTheme(true); setTheme((current) => current === 'dark' ? 'light' : 'dark') }

  return (
    <div className="app-shell" data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="site-content">
        <Hero />
        <About />
        <Skills />
        <Project />
        <Certificates />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <a className="footer-brand" href="#hero"><span className="brand-mark">C.</span><strong>Chetan Ilve</strong></a>
        <span>© {new Date().getFullYear()} Chetan Ilve. All rights reserved.</span>
=======
  return (
    <div className="app-shell">
      <StarBackground />
      <Navbar />
      <main className="site-content">
        <Hero />
        <Skills />
        <Project />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Chetan Ilva</span>
        <span>Designed & built with React</span>
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
        <a href="#hero">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
