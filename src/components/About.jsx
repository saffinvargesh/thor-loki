import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import { STATS } from '../data.js';

function Counter({ to, dec, run }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf;
    const t0 = performance.now(), dur = 1800;
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v.toFixed(dec)}</>;
}

export function SectionHead({ small, children }) {
  return (
    <Reveal className="sec-head">
      <small>{small}</small>
      <h2>{children}</h2>
      <div className="bar" />
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHead small="Who am I">About <span className="grad-text">Me</span></SectionHead>
        <div className="about-grid">
          <Reveal dir="left">
            <p><b>Hi, I'm Saffin Vargesh B</b> — a passionate and driven Computer Science graduate with hands-on experience in front-end development, healthcare data processing and software testing. I love turning ideas into clean, responsive, user-friendly web applications.</p>
            <p>My toolkit spans <b>React.js, JavaScript (ES6+), HTML5, CSS3</b>, with exposure to <b>Node.js, Express and MySQL</b>, plus test automation using <b>Java and Selenium WebDriver</b>. I'm eager to grow as a Full-Stack Developer and contribute innovative solutions.</p>
            <p><b>My mission?</b> To combine creativity and code to solve real-world problems and build solutions that matter. Outside tech, I'm a travel lover and cricket fan who enjoys connecting with people.</p>
            <div className="tags"><span>UI/UX Design</span><span>Web Design</span><span>Software Testing</span><span>Web Applications</span></div>
            <div className="quote">"Those who trust in the Lord will find their strength renewed… they will soar like eagles." — Isaiah 40:31</div>
          </Reveal>
          <Reveal dir="right" className="stats">
            {(shown) =>
              STATS.map((s) => (
                <div className="card stat" key={s.label}>
                  <h3 className="grad-text"><Counter to={s.to} dec={s.dec} run={shown} />{s.suffix}</h3>
                  <p>{s.label}</p>
                </div>
              ))
            }
          </Reveal>
        </div>
      </div>
    </section>
  );
}
