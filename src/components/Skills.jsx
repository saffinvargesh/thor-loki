import Reveal from './Reveal.jsx';
import { SectionHead } from './About.jsx';
import { MARQUEE, SKILL_GROUPS } from '../data.js';

export default function Skills() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section id="skills">
      <div className="container">
        <SectionHead small="My specialty">Skills &amp; <span className="grad-text">Tech Stack</span></SectionHead>
        <div className="skills-grid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} className="card" delay={i * 90}>
              {(shown) => (
                <>
                  <h3 className="skill-title"><i className={`fa-solid ${g.icon}`} />{g.title}</h3>
                  {g.bars.map(([label, pct]) => (
                    <div className="bar-row" key={label}>
                      <div className="lbl"><span>{label}</span><span>{pct}%</span></div>
                      <div className="track"><div className="fill" style={{ width: shown ? pct + '%' : 0 }} /></div>
                    </div>
                  ))}
                </>
              )}
            </Reveal>
          ))}
        </div>
        <Reveal className="marquee">
          <div className="marquee-track">
            {items.map(([icon, name], i) => (
              <span key={i}><i className={icon} />{name}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
