import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import { CV_URL, ROLES, SOCIALS } from '../data.js';

function useTyped(words) {
  const [text, setText] = useState('');
  useEffect(() => {
    let w = 0, c = 0, del = false, timer;
    const tick = () => {
      const word = words[w];
      setText(word.slice(0, c));
      if (!del && c === word.length) { del = true; timer = setTimeout(tick, 1400); return; }
      if (del && c === 0) { del = false; w = (w + 1) % words.length; }
      c += del ? -1 : 1;
      timer = setTimeout(tick, del ? 45 : 90);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTyped(ROLES);
  return (
    <section id="home">
      <div className="container hero">
        <Reveal dir="left">
          <span className="hello"><i className="fa-solid fa-circle" />Open to Front-End / Full-Stack roles</span>
          <h1>Hi, I'm <span className="grad-text">Saffin Vargesh</span></h1>
          <h2><span>{typed}</span><span className="typed-cursor" /></h2>
          <p>
            I craft fast, responsive and delightful web experiences with React.js, JavaScript and modern CSS — and I test
            them with Java &amp; Selenium so they just work. Computer Science graduate, patent author and a lifelong learner.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Hire Me</a>
            <a href={CV_URL} download="Saffin_Vargesh_CV.pdf" className="btn btn-ghost">
              <i className="fa-solid fa-download" /> Download CV
            </a>
          </div>
          <div className="socials">
            {SOCIALS.map(([href, icon, label]) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                <i className={icon} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal dir="right" className="avatar-wrap">
          <div className="avatar">SV</div>
          <div className="chip c1"><i className="fa-brands fa-react" />React</div>
          <div className="chip c2"><i className="fa-brands fa-js" />JavaScript</div>
          <div className="chip c3"><i className="fa-brands fa-html5" />HTML5</div>
          <div className="chip c4"><i className="fa-brands fa-java" />Selenium</div>
        </Reveal>
      </div>
      <div className="scroll-ind" />
    </section>
  );
}
