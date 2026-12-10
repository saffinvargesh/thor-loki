import { useEffect, useRef } from 'react';

/** Particle-network canvas + blobs + cursor glow + loader + progress bar */
export default function Background() {
  const cvRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const cv = cvRef.current;
    const ctx = cv.getContext('2d');
    let W, H, pts = [], raf;
    const mouse = { x: -999, y: -999 };

    const size = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      pts = Array.from({ length: Math.min(90, W / 14) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6,
      }));
    };
    const onMove = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (glowRef.current) { glowRef.current.style.left = e.clientX + 'px'; glowRef.current.style.top = e.clientY + 'px'; }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120 && d > 0) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = 'rgba(0,212,255,.7)'; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dd = Math.hypot(p.x - q.x, p.y - q.y);
          if (dd < 125) {
            ctx.strokeStyle = `rgba(124,92,255,${0.22 * (1 - dd / 125)})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };

    size(); draw();
    window.addEventListener('resize', size);
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      <canvas id="bg-canvas" ref={cvRef} />
      <div className="blob b1" />
      <div className="blob b2" />
      <div id="cursor-glow" ref={glowRef} />
    </>
  );
}
