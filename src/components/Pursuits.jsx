import Reveal from './Reveal.jsx';
import { SectionHead } from './About.jsx';
import { HOBBIES } from '../data.js';

export default function Pursuits() {
  return (
    <section id="pursuit">
      <div className="container">
        <SectionHead small="Beyond code">My <span className="grad-text">Pursuits</span></SectionHead>
        <div className="hobby-grid">
          {HOBBIES.map(([emoji, title, text], i) => (
            <Reveal className="card hobby" key={title} delay={i * 90}>
              <span className="em">{emoji}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
