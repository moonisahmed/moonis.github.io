import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import type { Project } from '../types/portfolio';
import { SkillIcon } from '../utils/skillIcons';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="work-card" role="listitem">
      <header className="work-header">
        <div className="project-brand">
          <img className="project-logo" src={project.logo} alt="" width={40} height={40} />
          <h3 className="work-title">{project.name}</h3>
        </div>
        <span className="work-period">{project.year}</span>
      </header>
      <p className="work-company">{project.tagline}</p>
      <p className="work-desc">{project.description}</p>
      {project.bullets.length > 0 && (
        <ul className="work-bullets" aria-label="Highlights">
          {project.bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ))}
        </ul>
      )}
      <div className="project-links">
        <a
          className="project-link"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaArrowUpRightFromSquare className="btn-icon" aria-hidden="true" />
          Live demo
        </a>
        <a
          className="project-link"
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub className="btn-icon" aria-hidden="true" />
          Source code
        </a>
      </div>
      <ul className="work-stack" aria-label="Technologies used">
        {project.stack.map((tech, index) => (
          <li key={index} className="tag">
            <SkillIcon skill={tech} className="tag-icon" />
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
