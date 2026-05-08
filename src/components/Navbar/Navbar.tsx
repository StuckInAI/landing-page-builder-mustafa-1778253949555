import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Leadership', href: '/leadership' },
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Community', href: '/#social' },
  ];

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <Zap size={28} className={styles.logoIcon} />
          <span>NexaVibe</span>
        </Link>

        <ul className={styles.links}>
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href.startsWith('/') && !l.href.includes('#') ? undefined : l.href}
                onClick={l.href.startsWith('/#') ? (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  const id = l.href.split('#')[1];
                  const el = document.getElementById(id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } : undefined}
                className={styles.link}
              >
                {l.href.startsWith('/') && !l.href.includes('#') ? (
                  <Link to={l.href} className={location.pathname === l.href ? styles.linkActive : ''}>
                    {l.label}
                  </Link>
                ) : (
                  l.label
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link to="/#pricing" className={styles.ctaBtn}>Get Started</Link>
          <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className={styles.mobile}>
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href.includes('#') ? '/' : l.href}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/#pricing" className={styles.mobileCta} onClick={() => setOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  );
}
