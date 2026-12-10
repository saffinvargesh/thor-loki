import { useEffect, useRef, useState } from 'react';
import { localReply } from '../data.js';

const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL || '/api/chat';
const WELCOME = "Hi! 👋 I'm Saffin's AI assistant. Ask me anything about his skills, projects, experience or how to hire him.";
const QUICK = ['Skills', 'Experience', 'Projects', 'Contact'];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(true);
  const [msgs, setMsgs] = useState([{ role: 'assistant', content: WELCOME }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { const t = setTimeout(() => setTip(false), 12000); return () => clearTimeout(t); }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  const ask = async (text) => {
    const next = [...msgs, { role: 'user', content: text }];
    setMsgs(next); setBusy(true);
    let reply = null;
    try {
      // Only send real conversation turns (skip the local welcome message) so roles start with "user".
      const payload = next.slice(1).slice(-10);
      const r = await fetch(CHAT_API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload }),
      });
      if (r.ok) { const j = await r.json(); if (j.reply) reply = j.reply; }
    } catch { /* fall back to local knowledge base */ }
    if (!reply) { await new Promise((r) => setTimeout(r, 600)); reply = localReply(text); }
    setMsgs((m) => [...m, { role: 'assistant', content: reply }]);
    setBusy(false);
  };

  const send = (text) => {
    const t = text.trim();
    if (!t || busy) return;
    setInput('');
    ask(t);
  };

  return (
    <>
      {tip && !open && <div id="chat-tip">👋 Ask my AI assistant about me!</div>}
      <button id="chat-fab" aria-label="Open chat" onClick={() => { setOpen((o) => !o); setTip(false); }}>
        <i className="fa-solid fa-robot" />
      </button>

      <div id="chat-box" className={open ? 'open' : ''} role="dialog" aria-label="Chat with Saffin's AI assistant">
        <div className="chat-head">
          <div className="bot-av"><i className="fa-solid fa-robot" /></div>
          <div><h4>Saffin's AI Assistant</h4><small>● Online · Ask me anything</small></div>
          <button aria-label="Close chat" onClick={() => setOpen(false)}><i className="fa-solid fa-xmark" /></button>
        </div>

        <div id="chat-msgs">
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'bot'}`}>{m.content}</div>
          ))}
          {busy && <div className="msg bot typing"><i /><i /><i /></div>}
          <div ref={endRef} />
        </div>

        <div className="quick">
          {QUICK.map((q) => (
            <button key={q} onClick={() => send(`Tell me about ${q.toLowerCase()}`)}>{q}</button>
          ))}
        </div>

        <form className="chat-in" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…" autoComplete="off" />
          <button type="submit" aria-label="Send"><i className="fa-solid fa-paper-plane" /></button>
        </form>
      </div>
    </>
  );
}
