
import { useState } from 'react'

import html5 from '../assets/html-5.png'
import css3 from '../assets/css-3.png'
import javascript from '../assets/javascript2.webp'
import typescript from '../assets/typescript.png'
import reactjs from '../assets/reactjs2.png'
import nodejs from '../assets/nodejs.svg'
import expressjs from '../assets/express-js.png'
import postgres from '../assets/postgres2.webp'
import mongodb from '../assets/mongodb2.png'
import tailwindcss from '../assets/tailwindcss2.png'
import github from '../assets/github.webp'
import gitimg from '../assets/gitimg.png'
import cpp from '../assets/C++.png'

const skills = [
  { name: 'JavaScript', image: javascript, group: 'Language' },
  { name: 'Python', mark: 'Py', markClass: 'python-mark', group: 'Language' },
  { name: 'Java', mark: '♨', markClass: 'java-mark', group: 'Language' },
  { name: 'C++', image: cpp, group: 'Language' },
  { name: 'React', image: reactjs, group: 'Frontend' },
  { name: 'Node.js', image: nodejs, group: 'Backend' },
  { name: 'Express', image: expressjs, group: 'Backend' },
  { name: 'MongoDB', image: mongodb, group: 'Database' },
  { name: 'PostgreSQL', image: postgres, group: 'Database' },
  { name: 'Docker', mark: '◈', markClass: 'docker-mark', group: 'Tools' },
  { name: 'Git', image: gitimg, group: 'Tools' },
  { name: 'GitHub', image: github, group: 'Tools' },
  { name: 'Tailwind CSS', image: tailwindcss, group: 'Frontend' },
  { name: 'WordPress', mark: 'W', markClass: 'wordpress-mark', group: 'CMS' },
  { name: 'TypeScript', image: typescript, group: 'Language' },
  { name: 'HTML5', image: html5, group: 'Frontend' },
  { name: 'CSS3', image: css3, group: 'Frontend' },
]

function SkillLogo({ skill, large = false }) {
  return (
    <div className={`skill-logo ${large ? 'skill-logo-large' : ''}`}>
      {skill.image ? (
        <img src={skill.image} alt={`${skill.name} logo`} />
      ) : (
        <span className={`skill-mark ${skill.markClass || ''}`}>
          {skill.mark}
        </span>
      )}
    </div>
  )
}

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(skills[0])

  const handleSkillSelect = (skill) => {
    setSelectedSkill(skill)
  }

  return (
    <section
      id="skills"
      className="section-wrap skills-section content-section"
    >
      <div className="section-heading section-heading-inline reveal">
        <p className="section-index">
          02 <span>—</span>
        </p>

        <h2>
          <span className="gradient-text">S</span>kills
        </h2>

        <p>
          Explore the technologies and tools I work with.
        </p>
      </div>

      <div className="skills-showcase reveal">

        {/* Skills Grid */}
        <div
          className="skills-picker"
          aria-label="Choose a technology"
        >
          <div className="skills-picker-grid">
            {skills.map((skill) => (
              <button
                type="button"
                key={skill.name}
                className={`skill-choice ${
                  selectedSkill.name === skill.name
                    ? 'is-selected'
                    : ''
                }`}
                onMouseEnter={() => handleSkillSelect(skill)}
                onFocus={() => handleSkillSelect(skill)}
                onClick={() => handleSkillSelect(skill)}
                aria-pressed={selectedSkill.name === skill.name}
                aria-label={`Show ${skill.name} logo`}
              >
                <SkillLogo skill={skill} />
                <span>{skill.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Skill Display */}
        <div
          className="selected-skill-panel"
          aria-live="polite"
          key={selectedSkill.name}
        >
          <div className="selected-skill-orbit" />

          <SkillLogo
            skill={selectedSkill}
            large
          />

          <h3>{selectedSkill.name}</h3>
        </div>

      </div>
    </section>
  )
}
