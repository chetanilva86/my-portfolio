<<<<<<< HEAD
=======
import { TypeAnimation } from 'react-type-animation'

>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
export default function Hero() {
  return (
    <section id="hero" className="hero-section section-wrap">
      <div className="hero-copy reveal">
<<<<<<< HEAD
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
=======
        <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
        <p className="hero-kicker">Hello, I'm</p>
        <h1>Chetan <span className="gradient-text">Ilva.</span></h1>
        <div className="hero-role"><span>I build </span><TypeAnimation sequence={['web experiences.', 1800, 'full-stack apps.', 1800, 'things for the web.', 1800]} wrapper="span" speed={45} repeat={Infinity} /></div>
        <p className="hero-description">A developer who enjoys turning ideas into clean, responsive, and useful digital experiences. I work across the frontend and backend, and I'm always learning something new.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
          <a className="button button-ghost" href="#contact">Let's talk <span>→</span></a>
        </div>
        <div className="hero-meta"><span><i>⌘</i> JavaScript ecosystem</span><span><i>⌖</i> Mumbai, India</span></div>
      </div>
      <div className="hero-visual reveal reveal-delay">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="hero-glow" />
        <div className="code-card">
          <div className="code-card-top"><div className="window-dots"><i /><i /><i /></div><span>developer.js</span><span className="code-live">● LIVE</span></div>
          <div className="code-lines"><p><b>const</b> developer = {'{'}</p><p className="indent"><em>name</em>: <strong>'Chetan Ilva'</strong>,</p><p className="indent"><em>role</em>: <strong>'Full Stack Developer'</strong>,</p><p className="indent"><em>learning</em>: [</p><p className="indent double"><strong>'React'</strong>, <strong>'Node.js'</strong>,</p><p className="indent double"><strong>'Databases'</strong>, <strong>'AI/ML'</strong></p><p className="indent">],</p><p className="indent"><em>mindset</em>: <strong>'Keep building'</strong></p><p>{'}'}</p><p className="code-cursor">▍</p></div>
          <div className="code-card-bottom"><span>✦ Curious by nature</span><span>100% caffeine-free code*</span></div>
        </div>
        <div className="floating-chip chip-top">✳ &nbsp; Creative thinking</div>
        <div className="floating-chip chip-bottom">&lt;/&gt; &nbsp; Building ideas</div>
      </div>
      <a className="scroll-cue" href="#skills"><span /> Scroll to explore</a>
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
    </section>
  )
}
