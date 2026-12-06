
import React from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { Icon } from '../components/Icons';

export function Projects() {
  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Projects</span>
          <h2 id="projects-heading">Featured &amp; Selected Work</h2>
          <p className="section-subtitle">
            Full-stack web applications, AI-powered platforms, and software
            engineering projects built with Python, Django, Flask, and Java.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="projects-footer">
          <a
            href="https://github.com/Soubhagya-Kabiraj"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline github-btn"
          >
            <Icon name="github" size={38} />
            <span>View More On GitHub</span>
            <Icon name="external" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
