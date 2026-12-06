import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

export function Navbar({ navItems, activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="navbar" ref={navRef}>
      <div className="navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Soubhagya Kabiraj — Back to top"
        >
          <span className="brand-mark">SK</span>
          <span className="brand-text">
            Soubhagya<span>.dev</span>
          </span>
        </a>

        <button
          type="button"
          className={`mobile-menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>

        <nav aria-label="Primary navigation">
          <ul
            id="primary-navigation"
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
