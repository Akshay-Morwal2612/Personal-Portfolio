import { ArrowUpRight } from 'iconoir-react';
const Project = () => {
  const projects = [
    {
      number: "01",
      name: "DS Programs",
      description: "A collection of data structure programs designed to make learning and understanding programming concepts easier.",
      img: "/images/ds-programs.png",
      technologies: ["REACT + VITE", "CSS"],
      category: "Educational Website",
      liveLink: "https://ds-programs-by-akshay.vercel.app/",
      githubLink: "https://github.com/Akshay-Morwal2612/DS-Programs",
      status: "In Progress",
      featured: true
    },
    {
      number: "02",
      name: "Tic Tac Toe",
      description: "An interactive two-player game featuring simple gameplay, winning combinations, and score management.",
      img: "/images/Tic-Tac-Toe.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "Web Game",
      liveLink: "https://tic-tac-toe-game-by-akshay.vercel.app/",
      githubLink: "https://github.com/Akshay-Morwal2612/Tic-Tac-Toe-Game",
      status: "Completed",
      featured: true
    },
    {
      number: "03",
      name: "Calculator",
      description: "A simple calculator application built to perform basic arithmetic operations and practise programming logic.",
      img: "/images/Calculator.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "Console Application",
      liveLink: "https://calculator-by-akshay.vercel.app/",
      githubLink: "https://github.com/Akshay-Morwal2612/Calculator",
      status: "Completed",
      featured: false
    },
    {
      number: "04",
      name: "Counter App",
      description: "A simple interactive counter application that allows users to increase, decrease, and reset values with ease.",
      img: "/images/counter.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "Web Application",
      liveLink: "https://counter-app-by-akshay.vercel.app/",
      githubLink: "https://github.com/Akshay-Morwal2612/Counter-App",
      status: "Completed",
      featured: true
    },
    {
      number: "05",
      name: "Study Planner App",
      description: "A study planning application designed to help students organise subjects, manage tasks, and keep track of their study progress.",
      img: "/images/study-planner.png",
      technologies: ["React + Vite", "CSS"],
      category: "Productivity Application",
      liveLink: "https://study-planer-app-by-akshay.vercel.app/",
      githubLink: "https://github.com/Akshay-Morwal2612/Study-Planer-App",
      status: "Completed",
      featured: true
    },
    {
      number: "06",
      name: "Chess",
      description:
        "A classic chess game that brings strategic gameplay to the browser, allowing players to challenge their skills and think ahead.",
      img: "/images/chess.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "Web Game",
      liveLink: "https://chess-game-by-akshay.vercel.app/",
      githubLink: "https://github.com/Akshay-Morwal2612/Chess-Game",
      status: "Completed",
      featured: true
    }
  ];

  return (
    <section className="project" id="projects">
      <div className="project-heading">
        <span className="project-eyebrow">Selected work</span>
        <h2>Projects</h2>
        <p>A few things I’ve been building and learning along the way.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-preview">
              <img src={project.img} alt={`${project.name} project preview`} loading="lazy" />
            </div>
            <div className="project-description">
              <div className="project-card-meta">
                <span className="project-number">PROJECT {project.number}</span>
                {project.featured && <span className="project-featured">Featured</span>}
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-details">
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>
              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span className="project-technology" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action project-action--source"
                >
                  Source code
                  <span style={{ marginLeft: '8px', padding: '4px 0' }}>
                    <ArrowUpRight strokeWidth={2.2} width={20} height={20} />
                  </span>
                </a>

                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action project-action--live"
                >
                  Live site
                  <span style={{ marginLeft: '8px', padding: '4px 0' }}>
                    <ArrowUpRight strokeWidth={2.2} width={20} height={20} />
                  </span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Project
