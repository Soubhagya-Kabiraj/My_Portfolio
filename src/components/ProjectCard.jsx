
import React from 'react';
import { Icon } from './Icons';

export function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'is-featured' : ''}`}>
      <div className="project-thumbnail">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
        />
        <div className="project-badges">
          {project.featured && (
            <span className="badge badge-accent">Featured</span>
          )}
          <span className="badge badge-status">
            <Icon name="check" size={12} />
            {project.status}
          </span>
        </div>
      </div>

      <div className="project-body">

        <div className="project-header">
          <div className="project-title-row">
            <h3>{project.title}</h3>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm github-btn"
              >
                <Icon name="github" size={14} />
                <span>GitHub</span>
              </a>
            )}
          </div>

          {project.subtitle && (
            <p className="project-subtitle">{project.subtitle}</p>
          )}
        </div>

        <p className="project-description">{project.description}</p>

        <ul className="tech-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {project.liveUrl && (
          <div className="project-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <Icon name="external" size={16} />
              <span>Live Demo</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
