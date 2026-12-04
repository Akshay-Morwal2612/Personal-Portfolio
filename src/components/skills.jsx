import { Code, Github, Flash } from 'iconoir-react';
import { GitBranch, Globe } from "lucide-react";

const Skills = () => {
  const skills = [
    { name: 'HTML', level: 'Strong', progress: 90, code: 'HTML' },
    { name: 'CSS', level: 'Strong', progress: 85, code: 'CSS' },
    { name: 'Python', level: 'Intermediate', progress: 70, code: 'PY' },
    { name: 'C', level: 'Intermediate', progress: 65, code: 'C' },
    { name: 'JavaScript', level: 'Basics', progress: 50, code: 'JS' },
    { name: 'SQL', level: 'Basics', progress: 45, code: 'SQL' },
    { name: 'React', level: 'Currently Learning', progress: 30, code: 'REACT' },
  ];

  const tools = [
  {
    name: "VS Code",
    icon:<Code />
  },
  {
    name: "GitHub",
    icon: <Github />
  },
  {
    name: "Git",
    icon: <GitBranch />
  },
  {
    name: "Vite",
    icon: <Flash />
  },
  {
    name: "Deploy",
    icon: <Globe />
  }
];

  return (
    <section className="skills" id="skills">
      <div className="skills-heading">
        <span className="skills-eyebrow">What I Use</span>
        <h2>Skills</h2>
        <p>A growing set of tools I use to understand problems and build projects.</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <article
            className="skill-card"
            key={skill.name}
            style={{ '--card-delay': `${index * 90}ms` }}
          >
            <div className="skill-card-top">
              <span className="skill-code">{skill.code}</span>
              <div>
                <h3>{skill.name}</h3>
                <span className="skill-level">{skill.level}</span>
              </div>
            </div>
            <div
              className="skill-progress"
              role="progressbar"
              aria-label={skill.name}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={skill.progress}
              aria-valuetext={skill.level}
            >
              <span
                style={{
                  '--skill-progress': `${skill.progress}%`,
                  '--bar-delay': `${650 + index * 120}ms`,
                }}
              />
            </div>
          </article>
        ))}
      </div>

      <div className="skills-heading tools-heading">
        <h2>Tools & Platforms</h2>
      </div>

      <div className="tools-grid">
        {tools.map((tool, index) => {
          return (
            <div
              className="tool-card"
              key={tool.name}
              style={{ '--card-delay': `${index * 90}ms` }}
            >
              <div className="tool-icon" aria-hidden="true">
                {tool.icon}
              </div>
              <h3>{tool.name}</h3>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
