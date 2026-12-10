import Reveal from './Reveal.jsx';
import { SectionHead } from './About.jsx';
import { PROJECTS } from '../data.js';

function Tilt({ children }) {
  const onMove = (e) => {
    const card = e.currentTarget, r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
  };
  const onLeave = (e) => { e.currentTarget.style.transform = ''; };
  return <div className="card proj" onMouseMove={onMove} onMouseLeave={onLeave}>{children}</div>;
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionHead small="My work">Featured <span className="grad-text">Projects</span></SectionHead>
        <div className="proj-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 90}>
              <Tilt>
                <div className={`proj-thumb ${p.g}`}><i className={`fa-solid ${p.icon}`} /></div>
                <div className="proj-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="tags" style={{ marginTop: 0 }}>{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <div className="proj-links">
                    <a href={p.link} {...(p.internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                      {p.cta} <i className="fa-solid fa-arrow-right" />
                    </a>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
