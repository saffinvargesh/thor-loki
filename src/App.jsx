import { useEffect, useState } from 'react';
import Background from './components/Background.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Achievements from './components/Achievements.jsx';
import Projects from './components/Projects.jsx';
import Pursuits from './components/Pursuits.jsx';
import Contact from './components/Contact.jsx';
import ChatBot from './components/ChatBot.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  return (
    <>
      <div id="loader" className={loading ? '' : 'hide'}><div className="loader-ring" /></div>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Achievements />
        <Projects />
        <Pursuits />
        <Contact />
      </main>
      <footer>
        <div className="container">© {new Date().getFullYear()} <b>Saffin Vargesh</b>. Designed &amp; built with ♥ in Chennai.</div>
      </footer>
      <ChatBot />
    </>
  );
}
