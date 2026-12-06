import React, { useState } from "react";
import { profile } from "../data/profile";
import { Icon } from "../components/Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const socialChannels = [
    {
      name: "LinkedIn",
      handle: "soubhagya-kabiraj-a0069228b",
      url: profile.socials.linkedin,
      icon: "linkedin",
    },
    {
      name: "GitHub",
      handle: "@Soubhagya-Kabiraj",
      url: profile.socials.github,
      icon: "github",
    },
    {
      name: "LeetCode",
      handle: "100+ DSA | Rating 1421",
      url: profile.socials.leetcode,
      icon: "leetcode",
    },
    {
      name: "Facebook",
      handle: "soubhagya.kabiraj",
      url: profile.socials.facebook,
      icon: "facebook",
    },
    {
      name: "Instagram",
      handle: "@postobhaatey",
      url: profile.socials.instagram,
      icon: "instagram",
    },
  ];

  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Contact</span>
          <h2 id="contact-heading">Let's Connect</h2>
          <p className="section-subtitle">
            Open to software engineering internships, full-stack Python &amp;
            Django roles, and technical collaborations.
          </p>
        </div>

        <div className="contact-layout">
          {/* LEFT: DIRECT CONTACT */}
          <div className="surface-card contact-primary-card">
            <h3>Direct Contact</h3>
            <p className="contact-intro">
              Reach out directly via email or connect with me on my
              developer profile.
            </p>

            <div className="contact-methods">
              {/* Email */}
              <div className="contact-method-row">
                <a
                  href={`mailto:${profile.email}`}
                  className="contact-method-link"
                >
                  <span className="contact-method-icon">
                    <Icon name="mail" size={20} />
                  </span>
                  <span>
                    <small>Email</small>
                    <strong>{profile.email}</strong>
                  </span>
                </a>

                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  <Icon name={copied ? "check" : "copy"} size={15} />
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Location */}
              <div className="contact-method-row contact-method-static">
                <span className="contact-method-icon">
                  <Icon name="map-pin" size={20} />
                </span>
                <span>
                  <small>Location</small>
                  <strong>{profile.location}</strong>
                </span>
              </div>

              {/* Professional Availability */}
              <div className="contact-method-row contact-method-static">
                <span className="contact-method-icon">
                  <Icon name="briefcase" size={20} />
                </span>

                <span>
                  <small>Professional Availability</small>
                  <strong>Open to Opportunities</strong>
                  <span className="availability-description">
                    Internships | Full-Time Roles | Technical Collaborations
                  </span>
                </span>
              </div>

              {/* Google Map */}
              <div className="map-wrapper">
                <iframe
                  src="https://maps.google.com/maps?q=Kulti,+West+Bengal,+India&z=13&output=embed"
                  title="Location map Kulti, West Bengal"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* RIGHT: SOCIAL PROFILES */}
          <div className="surface-card contact-social-card">
            <h3>Developer &amp; Social Profiles</h3>
            <p className="contact-intro">
              Explore my repositories, coding activity, and professional updates
              across platforms.
            </p>

            <div className="social-cards-grid">
              {socialChannels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-channel-card"
                >
                  <div className="social-channel-left">
                    <span className="social-channel-icon">
                      <Icon name={channel.icon} size={20} />
                    </span>
                    <div>
                      <strong>{channel.name}</strong>
                      <span>{channel.handle}</span>
                    </div>
                  </div>

                  <Icon
                    name="external"
                    size={16}
                    className="social-channel-arrow"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
