<<<<<<< HEAD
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
=======
const education = [
  {
    degree: 'Master of Science in Information Technology',
    short: 'MSc IT',
    institution: 'Vidyalankar School of Information Technology',
    duration: '2026 — Present',
    location: 'Mumbai, India',
    detail: 'Currently pursuing postgraduate studies, with a focus on software development, full-stack technologies, and practical projects.',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    short: 'BSc Computer Science',
    institution: 'B.G.P.S. College, University of Mumbai',
    duration: '2023 — 2026',
    location: 'Mumbai, India',
    detail: 'Built a foundation in programming, data structures, database management, computer networks, and core computer science concepts.',
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
  },
]

export default function Education() {
<<<<<<< HEAD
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
=======
  return <section id="education" className="section-wrap content-section">
    <div className="section-heading reveal"><p className="section-label">THE LEARNING JOURNEY</p><h2>Education & <span className="gradient-text">growth.</span></h2><p>Learning, building, and getting better with every step.</p></div>
    <div className="education-list">
      {education.map((item, index) => <article className="education-card reveal" key={item.short}>
        <div className="education-marker">0{index + 1}</div><div className="education-main"><div className="education-top"><div><p className="project-category">{item.short}</p><h3>{item.degree}</h3><p className="education-school">{item.institution}</p></div><span className="education-date">{item.duration}</span></div><p className="education-detail">{item.detail}</p><span className="education-location">⌖ &nbsp;{item.location}</span></div>
      </article>)}
    </div>
  </section>
>>>>>>> eff91dbdc84feeb3b215ef8a455f52487952a60e
}
