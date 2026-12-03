import { useState } from 'react'

const navLinks = [
  { href: '#hero', label: 'Home' },
<<<<<<< HEAD
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
=======
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

<<<<<<< HEAD
export default function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)

=======
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
  return (
    <header className="navbar-wrap">
      <nav className="navbar container-wide" aria-label="Main navigation">
        <a className="brand" href="#hero" onClick={() => setIsOpen(false)} aria-label="Chetan home">
<<<<<<< HEAD
          <span className="brand-mark">C.</span>
          <span className="brand-name">Chetan Ilve</span>
        </a>

        <button
          className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          type="button"
        >
          <span /><span /><span />
        </button>

        <ul className={`nav-links ${isOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setIsOpen(false)}>{link.label}</a>
            </li>
          ))}
          <li><a className="nav-cta" href="/cv.pdf" download>Resume <span>↓</span></a></li>
          <li>
            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <span className="theme-toggle-icon" aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
              <span>{theme === 'dark' ? 'Light' : 'Dark'} mode</span>
            </button>
          </li>
=======
          <span className="brand-mark">C<span>.</span></span>
          <span className="brand-name">chetan<span>ilva</span></span>
        </a>
        <button className={`menu-toggle ${isOpen ? 'is-open' : ''}`} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation" aria-expanded={isOpen}>
          <span /><span /><span />
        </button>
        <ul className={`nav-links ${isOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => <li key={link.href}><a href={link.href} onClick={() => setIsOpen(false)}>{link.label}</a></li>)}
          <li><a className="nav-cta" href="/cv.pdf" download>Download CV <span>↗</span></a></li>
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
        </ul>
      </nav>
    </header>
  )
}
