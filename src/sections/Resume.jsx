import React from "react";
import { profile } from "../data/profile";
import { Icon } from "../components/Icons";

export function Resume() {
  return (
    <section
      id="resume"
      className="section resume-section"
      aria-labelledby="resume-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Resume</span>
          <h2 id="resume-heading">Curriculum Vitae</h2>
          <p className="section-subtitle">
            Preview my resume directly below or download a PDF copy for offline
            review.
          </p>
        </div>

        <div className="surface-card resume-card">
          <div className="resume-toolbar">
            <div className="resume-doc-info">
              <div className="resume-doc-icon">
                <Icon name="file-text" size={26} />
              </div>
              <div>
                <h3>{profile.resumeFileName}</h3>
                <p>Soubhagya Kabiraj — Full-Stack Python & MERN Developer</p>
              </div>
            </div>

            <div className="resume-text">
              <p>
                Final-year Information Technology student with hands-on
                experience in software development, quality assurance, and
                building web applications. Experienced with React, TypeScript,
                Python, Django, Flask, and database technologies
              </p>
            </div>

            <div className="resume-actions">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <Icon name="external" size={20} />
                <span>Open in New Tab</span>
              </a>
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="btn btn-primary btn-sm"
              >
                <Icon name="download" size={20} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
