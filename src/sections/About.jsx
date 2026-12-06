import React from 'react';
import { profile } from '../data/profile';
import { Icon } from '../components/Icons';

export function About() {
  const { about } = profile;

  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">About Me</span>
          <h2 id="about-heading">Background &amp; Education</h2>
          <p className="section-subtitle">
            My academic journey, engineering foundation, and areas of technical focus.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-bio surface-card">
            <div className="profile-card-header">
              <div className="profile-card-icon">
                <Icon name="code" size={22} />
              </div>
              <div>
                <span className="card-kicker">About Me</span>
                <h3>Get to Know Me</h3>
              </div>
            </div>

            <div className="about-role-pills">
              {about.roles.map((role) => (
                <span key={role} className="role-pill">
                  {role}
                </span>
              ))}
            </div>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="surface-card developer-profile-card" aria-label="Developer profile highlights">
            <div className="profile-card-header">
              <div className="profile-card-icon">
                <Icon name="code" size={22} />
              </div>
              <div>
                <span className="card-kicker">Developer Profile</span>
                <h3>Building With Purpose</h3>
              </div>
            </div>

            <div className="stats-grid">
              {about.stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <Icon name={stat.icon} size={18} className="stat-icon" />
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="focus-block">
              <div className="profile-card-header">
                <div className="profile-card-icon">
                  <Icon name="check" size={22} />
                </div>
                <div>
                  <span className="card-kicker">Primary Focus</span>
                  <h3>What I Specialize In</h3>
                </div>
              </div>

              <p className="focus-title">{about.focusArea.title}</p>

              <ul className="tag-list">
                {about.focusArea.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>     

        <div className="education-block">
          <div className="subsection-header">
            <span className="section-kicker">Academic Journey</span>
            <h3>Education</h3>
          </div>

          <div className="education-grid">
            {about.education.map((edu) => (
              <article key={edu.degree} className="surface-card education-card">

                <div className="education-image">
                  <img src={edu.photo} alt={edu.institution} />
                </div>

                <div className="education-top">
                  <span className="meta-pill meta-pill--date">{edu.period}</span>
                  <span className="education-score">
                    {edu.resultLabel}: <strong>{edu.resultValue}</strong>
                  </span>
                </div>

                <h4>{edu.degree}</h4>
                <p className="education-stream">{edu.stream}</p>

                <p className="education-institution">
                  <Icon name="building" size={15} />
                  <span>{edu.institution}</span>
                </p>

                <p className="education-description">{edu.description}</p>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
