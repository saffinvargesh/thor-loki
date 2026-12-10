import Reveal from './Reveal.jsx';
import { SectionHead } from './About.jsx';
import { ACHIEVEMENTS } from '../data.js';

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <SectionHead small="Recognition">Patent &amp; <span className="grad-text">Competitions</span></SectionHead>
        <div className="ach-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal className="card ach" key={a.title} delay={(i % 4) * 90}>
              <i className={`big fa-solid ${a.icon} grad-text`} />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <small>{a.small}</small>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
