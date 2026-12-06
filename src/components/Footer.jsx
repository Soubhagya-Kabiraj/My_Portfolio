import React from "react";
import { profile } from "../data/profile";
import { Icon } from "./Icons";
import { SpotifyPlaylist } from "./SpotifyPlaylist";

export function Footer({ navItems, onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a
            href="#home"
            className="navbar-brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
          >
            <span className="brand-mark">SK</span>
            <span className="brand-text">
              Soubhagya<span>.dev</span>
            </span>
          </a>
          <p className="footer-tagline">
            Full-Stack Python &amp; MERN Developer building reliable web
            applications.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <SpotifyPlaylist />

      </div>

      <div className="footer-bottom">
        <p>
          © {year} <span>{profile.name}</span> | Designed & Developed ❤️ with
          Passion.
        </p>
      </div>
    </footer>
  );
}
