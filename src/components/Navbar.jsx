import { useEffect, useState } from 'react';
import { profile } from '../data.js';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
      <a className="brand" href="#home" aria-label="Rajdip De Sarkar home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" role="img" aria-hidden="true">
            <path d="M32 8c-12.4 0-21.8 9.6-21.8 21.8 0 15 12.4 26.2 21.8 26.2S53.8 44.8 53.8 29.8C53.8 17.6 44.4 8 32 8Z" />
            <path d="M24 26.8 14.8 24l7.1 11.9L24 26.8Zm16 0 9.2-2.8-7.1 11.9L40 26.8Z" />
            <path d="M17.6 22.8c4.7-4.8 9.5-6.7 14.4-6.7s9.7 1.9 14.4 6.7" />
            <path d="M16.4 28.8c4.6 2.4 9.8 3.6 15.6 3.6s11-1.2 15.6-3.6" />
            <path d="M32 16.1v33.7" />
            <path d="M24.6 18.4 32 32.4l-5.4 16.1" />
            <path d="M39.4 18.4 32 32.4l5.4 16.1" />
          </svg>
        </span>
        <span>{profile.name}</span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <nav className={`nav-links ${open ? 'nav-links--open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="nav-cta" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
