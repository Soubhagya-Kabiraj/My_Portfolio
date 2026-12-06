
import React from 'react';
import { Icon } from './Icons';

export function ExperienceCard({ item, variant = 'professional' }) {
  return (
    <article className={`experience-card experience-card--${variant}`}>
      <div className="experience-card-top">

        <div className="experience-org">
          <div className="experience-icon">
            <Icon name={item.icon} size={20} />
          </div>

          <div className="experience-org-content">
            <h3>{item.organization}</h3>
            <p className="experience-role">{item.role}</p>
          </div>
        </div>

        <div className="experience-meta">
          <span className="meta-pill meta-pill--date">
            <Icon name="calendar" size={13} />
            {item.date}
          </span>

          <span className={`meta-pill meta-pill--${variant}`}>
            {item.badge}
          </span>
        </div>

      </div>

      <p className="experience-summary">{item.summary}</p>

      {item.contributions && item.contributions.length > 0 && (
        <ul className="experience-list">
          {item.contributions.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {item.researchPaper && (
        <div className="research-highlight">
          <div className="research-highlight-label">
            <Icon name="file-text" size={15} />
            <span>Research Paper</span>
            <span className="research-status">
              {item.researchPaper.status}
            </span>
          </div>
          <h4>{item.researchPaper.title}</h4>
          <p>{item.researchPaper.description}</p>
        </div>
      )}

      {item.tags && item.tags.length > 0 && (
        <ul className="tag-list">
          {item.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}

      {item.link && (
        <div className="experience-card-footer">
          <a
            href={item.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            <span>{item.link.label}</span>
            <Icon name="external" size={15} />
          </a>
        </div>
      )}
    </article>
  );
}
