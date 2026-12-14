import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV } from '../config';
import { useContent } from '../content/store';
import SectionLink from './SectionLink';

const MOBILE = [['collections', 'Collections'], ['themes', 'Coffrets à thème'], ['configurateur', 'Configurateur 3D'], ['sur-mesure', 'Sur-mesure'], ['faq', 'Questions fréquentes'], ['/blog', 'Blog'], ['contact', 'Contact & devis']];

export default function Header() {
  const { pathname } = useLocation();
  const { phoneLabel } = useContent('general');
  const home = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);

  // fond plus opaque au défilement + section en cours surlignée
  useEffect(() => {
    const ids = NAV.map(([to]) => to).filter(to => !to.startsWith('/'));
    const onScroll = () => {
      setScrolled(scrollY > 40);
      if (!home) return;
      let cur = null;
      ids.forEach(id => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
      setActive(cur);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [home]);

  // menu mobile
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const esc = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = to => (to.startsWith('/') ? pathname.startsWith(to) : home && active === to);

  return (
    <>
      <header>
        <div className={'nav' + (scrolled || !home ? ' scrolled' : '')}>
          <Link to="/" className="logo" aria-label="Avia Prestige, accueil"><b>Avia</b><small>Prestige</small></Link>
          <nav className="links" aria-label="Navigation principale">
            {NAV.map(([to, label]) => (
              <SectionLink key={to} to={to} className={isActive(to) ? 'active' : undefined} aria-current={to.startsWith('/') && isActive(to) ? 'page' : undefined}>{label}</SectionLink>
            ))}
          </nav>
          <SectionLink to="contact" className="btn btn-gold"><span className="l">Demander un devis</span><span className="s">Devis</span></SectionLink>
          <button type="button" className="burger" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="mmenu" onClick={() => setOpen(o => !o)}><span /></button>
        </div>
      </header>
      <nav className="mmenu" id="mmenu" aria-label="Menu mobile">
        {MOBILE.map(([to, label], i) => (
          <SectionLink key={to} to={to} onClick={() => setOpen(false)} style={{ transitionDelay: open ? 0.25 + i * 0.06 + 's' : '0s' }}>{label}</SectionLink>
        ))}
        <small>WhatsApp · {phoneLabel}</small>
      </nav>
    </>
  );
}
