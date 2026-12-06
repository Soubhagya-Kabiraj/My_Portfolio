
import React from "react";
import { achievements } from "../data/achievements";
import { Icon } from "../components/Icons";

function AchievementCard({ item }) {
  return (
    <article className="surface-card achievement-card">

      {/* Certificate Image */}
      <div className="achievement-image">
        {item.pic ? (
          <img
            src={`/${item.pic.replace(/^\/+/, "")}`}
            alt={`${item.title} certificate`}
            loading="lazy"
          />
        ) : (
          <div className="achievement-placeholder">
            <Icon name={item.icon} size={34} />
          </div>
        )}

        {/* Image Overlay Badges */}
        <div className="achievement-badges">
          <span className="achievement-image-icon">
            <Icon name={item.icon} size={15} />
          </span>

          <span className={`status-pill status-pill--${item.statusType}`}>
            {item.status}
          </span>
        </div>
      </div>

      {/* Achievement Details */}
      <div className="achievement-body">

        <span className="achievement-issuer">
          <Icon name="award" size={13} />
          <span>{item.issuer}</span>
        </span>

        <h3>{item.title}</h3>

        <p className="achievement-description">
          {item.description}
        </p>

        <ul className="tag-list">
          {item.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {item.url && (
          <div className="achievement-footer">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              <span>{item.linkLabel}</span>
              <Icon name="external" size={14} />
            </a>
          </div>
        )}

      </div>
    </article>
  );
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section achievements-section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-kicker">
            Achievements &amp; Certifications
          </span>

          <h2 id="achievements-heading">
            Credentials &amp; Milestones
          </h2>

          <p className="section-subtitle">
            Verified technical certifications, competitive programming
            milestones, hackathon recognition, and open-source contributions.
          </p>
        </div>

      </div>

      {/* Automatic Infinite Carousel */}
      <div className="achievement-carousel">

        <div className="achievement-track">

          <div className="achievement-group">
            {achievements.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </div>

          {/* Duplicate group for seamless scrolling */}
          <div
            className="achievement-group"
            aria-hidden="true"
            inert=""
          >
            {achievements.map((item) => (
              <AchievementCard
                key={`duplicate-${item.id}`}
                item={item}
              />
            ))}
          </div>

        </div>
      </div>
      
    </section>
  );
}
