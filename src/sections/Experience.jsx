import React from 'react';
import { hackathonsExperience, professionalExperience } from '../data/experience';
import { ExperienceCard } from '../components/ExperienceCard';
import { Icon } from '../components/Icons';

export function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Experience</span>
          <h2 id="experience-heading">Hackathons &amp; Professional Journey</h2>
          <p className="section-subtitle">
            Competitive engineering hackathons separated cleanly from industry internship and leadership roles.
          </p>
        </div>

        <div className="experience-columns">
          <div className="experience-column">
            <div className="column-header">
              <div className="column-icon column-icon--hackathon">
                <Icon name="trophy" size={20} />
              </div>
              <div>
                <h3>Hackathons &amp; Competitions</h3>
                <p>Team-based problem solving and rapid prototyping</p>
              </div>
            </div>
            <div className="experience-stack">
              {hackathonsExperience.map((item) => (
                <ExperienceCard key={item.id} item={item} variant="hackathon" />
              ))}
            </div>
          </div>

          <div className="experience-column">
            <div className="column-header">
              <div className="column-icon column-icon--professional">
                <Icon name="briefcase" size={20} />
              </div>
              <div>
                <h3>Internship &amp; Professional Experience</h3>
                <p>Industry QA, software development, and leadership</p>
              </div>
            </div>
            <div className="experience-stack">
              {professionalExperience.map((item) => (
                <ExperienceCard key={item.id} item={item} variant="professional" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
