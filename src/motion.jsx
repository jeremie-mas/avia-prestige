import { Children, cloneElement, isValidElement, useCallback, useEffect, useRef, useState } from 'react';

const mq = q => typeof window !== 'undefined' && window.matchMedia(q).matches;
export const REDUCE = mq('(prefers-reduced-motion: reduce)');
export const FINE = mq('(pointer: fine)');

/** Renvoie [ref, vu] : vu passe à true la première fois que l'élément entre à l'écran. */
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/** Inclinaison 3D avec reflet qui suit la souris. */
export function useTilt(ref, max) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !max || !FINE || REDUCE) return;
    const enter = () => { el.style.transition = 'transform .15s ease-out, opacity 1s'; };
    const move = e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) scale(1.02)`;
    };
    const leave = () => { el.style.transition = 'transform .7s cubic-bezier(.2,.7,.2,1), opacity 1s'; el.style.transform = ''; };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref, max]);
}

/** Bloc qui apparaît en basculant en 3D, avec inclinaison optionnelle. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, tilt = 0, style, children, ref: outer, ...rest }) {
  const [ref, seen] = useInView();
  useTilt(ref, tilt);
  const setRef = useCallback(el => {
    ref.current = el;
    if (typeof outer === 'function') outer(el); else if (outer) outer.current = el;
  }, [ref, outer]);
  const cls = [className, 'rv', seen && 'in', tilt && FINE && !REDUCE && 'tilt'].filter(Boolean).join(' ');
  return (
    <Tag ref={setRef} className={cls} style={delay ? { transitionDelay: delay + 'ms', ...style } : style} {...rest}>
      {children}
    </Tag>
  );
}

/* Découpe un titre en mots animés, en gardant <em> et <br>. */
function split(children, mode, st) {
  return Children.toArray(children).flatMap(node => {
    if (typeof node === 'string') {
      return node.split(/(\s+)/).map(t => {
        if (!t.trim()) return t;
        const k = st.i++;
        return mode === 'hero'
          ? <span key={k} className="w" style={{ animationDelay: 0.25 + k * 0.08 + 's' }}>{t}</span>
          : <span key={k} className="wm"><span style={{ transitionDelay: k * 0.07 + 's' }}>{t}</span></span>;
      });
    }
    if (isValidElement(node) && node.type !== 'br') return cloneElement(node, {}, split(node.props.children, mode, st));
    return node;
  });
}

/** Titre de section : les mots montent un à un quand il apparaît. */
export function Title({ className = 'serif', style, children }) {
  const [ref, seen] = useInView(0.3);
  if (REDUCE) return <h2 className={className} style={style}>{children}</h2>;
  return (
    <h2 ref={ref} className={className + (seen ? ' lit' : '')} style={style}>
      {split(children, 'title', { i: 0 })}
    </h2>
  );
}

export const splitHero = children => (REDUCE ? children : split(children, 'hero', { i: 0 }));
