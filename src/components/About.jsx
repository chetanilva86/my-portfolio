
const facts = [
  { icon: '⌂', label: 'Education', value: 'MSc IT — VSIT, Mumbai' },
  { icon: '⌘', label: 'Specialization', value: 'Full-Stack Web Development' },
  { icon: '⌖', label: 'Location', value: 'Mumbai, India' },
  { icon: '◎', label: 'Career Goal', value: 'Software Developer' },
]

const highlights = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive and user-friendly interfaces using HTML, CSS, JavaScript and React.',
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Developing REST APIs and server-side applications using Node.js and Express.',
  },
  {
    number: '03',
    title: 'Database Management',
    description: 'Working with MongoDB and PostgreSQL to manage application data.',
  },
]

export default function About() {
  return (
    <section id="about" className="about-section section-wrap">

      <div className="about-intro">
        <p className="section-index">01 <span>—</span> ABOUT ME</p>

        <h2>
          About <span className="gradient-text">Me.</span>
        </h2>

        <p>
          I'm an MSc IT student at VSIT, Mumbai, with a passion
          for full-stack development. I enjoy creating web
          applications, solving practical problems and learning
          modern technologies to build useful digital products.
        </p>
      </div>

      <div className="about-facts">
        {facts.map((fact) => (
          <div className="about-fact" key={fact.label}>
            <span className="about-fact-icon">{fact.icon}</span>
            <strong>{fact.label}</strong>
            <span>{fact.value}</span>
          </div>
        ))}
      </div>

      <div className="design-system">
        <p className="section-label">WHAT I DO</p>
        <h3>My <span>Expertise.</span></h3>

        <div className="identity-details">
          {highlights.map((item) => (
            <div className="expertise-item" key={item.number}>
              <strong>{item.number}</strong>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
