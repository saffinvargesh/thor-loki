import { useEffect, useState } from 'react';
import { NAV } from '../data.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 40);
      setProgress(h > 0 ? (y / h) * 100 : 0);
      setShowTop(y > 600);
      let cur = NAV[0][0];
      NAV.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div id="progress" style={{ width: progress + '%' }} />
      <header className={scrolled ? 'scrolled' : ''}>
        <nav className="container">
          <a href="#home" className="logo">Saffin<span>.</span></a>
          <ul className={`nav-links ${open ? 'open' : ''}`}>
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
          <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </nav>
      </header>
      <button
        id="topbtn" className={showTop ? 'show' : ''} aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fa-solid fa-arrow-up" />
      </button>
    </>
  );
}
