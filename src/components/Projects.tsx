import { projects } from '../data/profile'

export function Projects() {
  return (
    <ul className="projects">
      {projects.map((project) => (
        <li className="project" key={project.name}>
          <div className="project-head">
            <h3>{project.name}</h3>
            <p className="status" data-status={project.status}>
              {project.status}
            </p>
          </div>
          <p>{project.description}</p>
          <p className="project-tech">{project.tech.join(', ')}</p>
          {project.link && (
            <a className="project-link" href={project.link.href}>
              {project.link.label}
              <span className="visually-hidden"> for {project.name}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
