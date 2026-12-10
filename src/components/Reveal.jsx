import { useEffect, useRef, useState } from 'react';

/** Scroll-reveal wrapper. dir: '' | 'left' | 'right'. Children can be a render function receiving `shown`. */
export default function Reveal({ as: Tag = 'div', dir = '', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${dir} ${shown ? 'in' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {typeof children === 'function' ? children(shown) : children}
    </Tag>
  );
}
