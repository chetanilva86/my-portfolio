const milestones = [
  {
    icon: '♧',
    year: '2023',
    title: 'Academic Foundation',
    detail: 'BSc Computer Science · University of Mumbai'
  },
  {
    icon: '♧',
    year: '2026',
    title: 'Postgraduate Education',
    detail: 'MSc Information Technology · VSIT, Mumbai'
  },
  {
    icon: '</>',
    year: 'Development',
    title: 'Full-Stack Development',
    detail: 'React · Node.js · Express · MongoDB'
  },
  {
    icon: '▣',
    year: 'Professional Experience',
    title: 'Web Development Intern',
    detail: '[Company Name]'
  },
  {
    icon: '⚑',
    year: 'Career Focus',
    title: 'Software Engineering & Data Analytics',
    detail: 'Professional Growth & Technical Excellence'
  },
]

export default function Education() {
  return (
    <section id="education" className="section-wrap journey-section content-section">
      <div className="section-heading section-heading-inline reveal">
        <p className="section-index">05 <span>—</span></p>
        <h2>My <span className="gradient-text">Journey</span></h2>
        <p>My academic and learning journey so far.</p>
      </div>
      <div className="journey-track reveal">
        <div className="journey-line" />
        {milestones.map((item) => (
          <article className="journey-item" key={item.year}>
            <div className="journey-icon">{item.icon}</div>
            <h3>{item.year}</h3>
            <p>{item.title}</p>
            <span>{item.detail}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
