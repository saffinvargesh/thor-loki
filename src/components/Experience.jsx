import Reveal from './Reveal.jsx';
import { SectionHead } from './About.jsx';
import { TIMELINE } from '../data.js';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionHead small="My journey">Experience &amp; <span className="grad-text">Education</span></SectionHead>
        <div className="timeline">
          {TIMELINE.map((t) => (
            <Reveal className="t-item" key={t.title}>
              <div className="t-dot" />
              <div className="card">
                <span className="t-date">{t.date}</span>
                <h3>{t.title}</h3>
                <h4>{t.sub}</h4>
                {t.list ? <ul>{t.list.map((li) => <li key={li}>{li}</li>)}</ul> : <p>{t.text}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
