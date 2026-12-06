import React from 'react';
import { profile } from '../data/profile';
import { Icon } from '../components/Icons';

export function Home({ onNavigate }) {
  return (
    <section id="home" className="section hero-section" aria-label="Home">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">{profile.greeting}</span>
            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-headline">{profile.headline}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                <span>View Projects</span>
                <Icon name="arrow-right" size={18} />
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <span>Let's Connect</span>
                <Icon name="mail" size={18} />
              </a>
            </div>

            <div className="hero-socials" aria-label="Developer profiles">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <Icon name="github" size={23} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <Icon name="linkedin" size={23} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <Icon name="leetcode" size={23} />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="hero-portrait-frame">
              <img
                src={profile.photo}
                alt="Portrait of Soubhagya Kabiraj"
                className="hero-portrait"
              />
            </div>
          </div>
        </div>

        <div className="what-i-do">
          <div className="what-i-do-header">
            <span className="section-kicker">What I Do</span>
            <h2>Turning Ideas Into Practical Solutions</h2>
          </div>
          <div className="services-grid">
            {profile.whatIDo.map((item) => (
              <div key={item.id} className="surface-card service-card">
                <div className="service-icon">
                  <Icon name={item.icon} size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
