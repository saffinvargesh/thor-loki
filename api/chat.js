// Vercel serverless function -> place this file at  /api/chat.js  in your project.
// Set ANTHROPIC_API_KEY in Vercel > Project > Settings > Environment Variables.
// Your API key stays on the server and is never exposed in the browser.

const SYSTEM = `You are the friendly AI assistant on Saffin Vargesh B's portfolio website. Answer visitor questions about Saffin using ONLY the facts below. Keep replies short (max ~90 words), warm and professional. If something is not covered, say you don't know and suggest contacting him. Encourage recruiters to use the contact form.

FACTS
- Front-End Developer, Chennai, India. Email: saffinvargesh@gmail.com, Phone: +91-9042309468. LinkedIn: linkedin.com/in/saffin-vargesh-b-99b130243. GitHub: github.com/saffvargesh.
- Computer Science graduate, passionate about front-end development, healthcare data processing, web technologies; wants to grow as a Full-Stack Developer.
- Skills: HTML5, CSS3, JavaScript (ES6+), React.js, Responsive Design; Node.js and Express.js (basics); MySQL (basics); Java and Selenium WebDriver test automation; Git & GitHub; VS Code, Netlify, Chrome DevTools; C, C++, Java.
- Experience: Process Executive at Omega Healthcare Management Services Pvt Ltd, Chennai (2025-present): medical claims data entry for US patients/providers, processing insurance claims, reviewing diagnosis codes and treatment records, following up on pending/denied claims. Frontend Developer Intern at Izeon Innovative Pvt Ltd, Chennai (June-July 2023): React.js/HTML5/CSS3/JS features, responsive UI, browser compatibility.
- Projects: Movie Booking Website, E-Commerce Shoe Store (listing + cart), Personal Portfolio (all HTML5/CSS3/JavaScript).
- Education: B.E. Computer Science and Engineering, Francis Xavier Engineering College, 2021-2025, CGPA 8.3/10. HSC 83% (2021), SSLC 80% (2019).
- Patent published: Women Safety Band Integrated with AI, Application No 202341080120 A.
- Competitions: TNSCST 2022-23 (road accident detector with sensor and GPS), TN Startup 2022-23 (FARM BOT, IoT), Smart India Hackathon 2023-24 (pesticide identification app for farmers), skill training for juniors and students.
- Hobbies: cricket, musical keyboard, reading, travel.`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'No API key configured' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const messages = (body.messages || [])
      .slice(-10)
      .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }));
    if (!messages.length || messages[0].role !== 'user') return res.status(400).json({ error: 'Bad messages' });

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: process.env.CHAT_MODEL || 'claude-haiku-5-5',
        max_tokens: 300,
        system: SYSTEM,
        messages
      })
    });
    if (!r.ok) return res.status(502).json({ error: 'Upstream error' });
    const data = await r.json();
    const reply = (data.content || []).map(c => c.text || '').join('').trim();
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: 'Server error' });
  }
}
