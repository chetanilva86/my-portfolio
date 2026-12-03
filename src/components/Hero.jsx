export default function Hero() {
  return (
    <section id="hero" className="hero-section section-wrap">
      <div className="hero-copy reveal">
        <p className="hero-kicker"><span /> PORTFOLIO</p>
        <h1>Chetan <span className="gradient-text">Ilva</span></h1>
        <h2 className="hero-role">Full-Stack Developer</h2>
        <p className="hero-description">
          MSc IT student and developer passionate about building scalable web applications,
          working with data, and exploring AI/ML.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View Projects <span>↗</span></a>
          <a className="button button-ghost" href="#contact">Contact Me <span>✉</span></a>
        </div>
        <div className="hero-socials" aria-label="Social links">
          <a href="https://github.com/chetanilva86" target="_blank" rel="noreferrer" aria-label="GitHub">⌘</a>
          <a href="https://www.linkedin.com/in/chetan-ilva-6ab801351/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          <a href="https://www.instagram.com/ch_etan5419/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
          <a href="https://x.com/ChetanIlve76920" target="_blank" rel="noreferrer" aria-label="X">𝕏</a>
        </div>
      </div>

      <div className="hero-visual reveal reveal-delay">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-red-glow" />
        <div className="portrait-frame">
          <img src="/profile-portrait.png" alt="Portrait of Chetan Ilva" className="hero-portrait" />
        </div>
        <div className="hero-code-chip chip-code">&lt;/&gt;</div>
        <div className="hero-code-chip chip-terminal">&gt;_</div>
        <div className="portrait-note">CREATIVE DEVELOPER <span>✦</span></div>
      </div>
    </section>
  )
}
