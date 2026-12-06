import React from 'react';
import { skillCategories } from '../data/skills';
import { Icon } from '../components/Icons';

export function Skills() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Technical Skills</span>
          <h2 id="skills-heading">Tools &amp; Technologies</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and engineering concepts I work with to build software applications.
          </p>
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map((category) => (
            <article key={category.id} className="surface-card skill-category-card">
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  <Icon name={category.icon} size={20} />
                </div>
                <h3>{category.title}</h3>
              </div>
              <ul className="skill-items-list">
                {category.items.map((skill) => (
                  <li key={skill} className="skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
