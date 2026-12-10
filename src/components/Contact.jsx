import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Reveal from './Reveal.jsx';
import { SectionHead } from './About.jsx';

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const configured = PUBLIC_KEY && SERVICE_ID && TEMPLATE_ID && !PUBLIC_KEY.startsWith('YOUR_');

const EMPTY = { from_name: '', from_email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.from_name.trim() || !/^\S+@\S+\.\S+$/.test(form.from_email) || !form.subject.trim() || !form.message.trim()) {
      return setStatus({ type: 'err', text: 'Please fill in all fields with a valid email.' });
    }
    if (!configured) {
      return setStatus({ type: 'err', text: 'EmailJS is not configured yet — add your keys to the .env file (see README).' });
    }
    setSending(true); setStatus({ type: '', text: '' });
    try {
      await emailjs.send(
        SERVICE_ID, TEMPLATE_ID,
        { ...form, reply_to: form.from_email, to_name: 'Saffin' },
        { publicKey: PUBLIC_KEY }
      );
      setStatus({ type: 'ok', text: "✅ Message sent! I'll get back to you soon." });
      setForm(EMPTY);
    } catch (err) {
      console.error(err);
      setStatus({ type: 'err', text: '❌ Could not send. Please email me directly at saffinvargesh@gmail.com' });
    }
    setSending(false);
  };

  return (
    <section id="contact">
      <div className="container">
        <SectionHead small="Get in touch">Let's <span className="grad-text">Work Together</span></SectionHead>
        <div className="contact-grid">
          <Reveal dir="left">
            <div className="c-item"><i className="fa-solid fa-location-dot" /><div><small>Location</small>Sokkankudieruppu, Thoothukudi – 628653 · Chennai</div></div>
            <div className="c-item"><i className="fa-solid fa-envelope" /><div><small>Email</small><a href="mailto:saffinvargesh@gmail.com">saffinvargesh@gmail.com</a></div></div>
            <div className="c-item"><i className="fa-solid fa-phone" /><div><small>Call</small><a href="tel:+919042309468">+91 90423 09468</a></div></div>
            <div className="c-item"><i className="fa-brands fa-linkedin-in" /><div><small>LinkedIn</small><a href="https://www.linkedin.com/in/saffin-vargesh-b-99b130243" target="_blank" rel="noopener noreferrer">saffin-vargesh-b</a></div></div>
          </Reveal>

          <Reveal as="form" dir="right" className="card" onSubmit={onSubmit} noValidate>
            <div className="row">
              <div className="field"><input type="text" name="from_name" placeholder="Your Name" value={form.from_name} onChange={onChange} required /></div>
              <div className="field"><input type="email" name="from_email" placeholder="Your Email" value={form.from_email} onChange={onChange} required /></div>
            </div>
            <div className="field"><input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={onChange} required /></div>
            <div className="field"><textarea name="message" placeholder="Your Message" value={form.message} onChange={onChange} required /></div>
            <button type="submit" className={`btn btn-primary ${sending ? 'loading' : ''}`} disabled={sending}>
              <span className="spin" />
              <span>{sending ? 'Sending…' : 'Send Message'}</span> <i className="fa-solid fa-paper-plane" />
            </button>
            <div id="form-status" className={status.type} role="status">{status.text}</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
