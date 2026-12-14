import { useEffect, useRef, useState } from 'react';
import { useArticles, useContent } from '../content/store';
import { Reveal, Title } from '../motion';
import { Link } from 'react-router-dom';
import SectionLink from '../components/SectionLink';
import { Arrow } from '../components/icons';

export function SurMesure() {
  const c = useContent('surMesure');
  return (
    <section className="dark" id="sur-mesure">
      <div className="wrap split">
        <Reveal className="photo" tilt={7}>
          <img loading="lazy" decoding="async" src={c.image} alt={c.alt} />
          <div className="badge"><span>{c.badge}</span></div>
        </Reveal>
        <Reveal>
          <span className="eyebrow">05 / Sur-mesure</span>
          <Title style={{ marginTop: 16 }}>{c.titre}<br /><em>{c.titreEm}</em></Title>
          <p className="lead">{c.texte}</p>
          <ul className="chips">
            {c.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
          <SectionLink to="contact" className="btn btn-gold">Imaginer mon coffret <Arrow /></SectionLink>
        </Reveal>
      </div>
    </section>
  );
}


export function Steps() {
  const c = useContent('deroule');
  const [flipped, setFlipped] = useState({});
  const imgs = useRef([]);
  // galerie : rotation 3D liée au défilement
  useEffect(() => {
    const onScroll = () => imgs.current.forEach((im, i) => {
      const r = im.getBoundingClientRect(), c = (r.top + r.height / 2) / innerHeight - 0.5;
      im.style.transform = `perspective(900px) rotateX(${c * -25}deg) rotateY(${(i - 1.5) * c * -14}deg) translateZ(${-Math.abs(c) * 80}px)`;
    });
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (
    <section id="etapes">
      <div className="wrap">
        <Reveal className="head">
          <div><span className="eyebrow">06 / Déroulé</span><Title>{c.titre}<br /><em>{c.titreEm}</em></Title></div>
          <p>{c.intro}</p>
        </Reveal>
        <ol className="steps">
          {c.etapes.slice(0, 4).map(({ titre: s, texte: t }, i) => (
            <Reveal as="li" key={i} delay={i * 80} tabIndex={0} className={flipped[i] ? 'flipped' : ''} onClick={() => setFlipped(f => ({ ...f, [i]: !f[i] }))}>
              <div className="flip">
                <div className="face front"><strong>{s}</strong><em>Survolez pour en savoir plus</em></div>
                <div className="face back"><strong>{s}</strong><span>{t}</span></div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="strip">
          {c.galerie.slice(0, 4).map(({ image: src, alt }, i) => <img key={i} ref={el => { imgs.current[i] = el; }} loading="lazy" decoding="async" src={src} alt={alt} />)}
        </Reveal>
      </div>
    </section>
  );
}

export function Journal() {
  const articles = useArticles();
  return (
    <section className="journal" id="journal">
      <div className="wrap">
        <Reveal className="head">
          <div><span className="eyebrow">Le blog</span><Title>Conseils &amp;<br /><em>idées cadeaux</em></Title></div>
          <Link to="/blog" className="btn btn-dark">Tous les articles</Link>
        </Reveal>
        <div className="jgrid">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal as={Link} to={`/blog/${a.slug}`} key={a.slug} className="jpost" tilt={7} delay={i * 80}>
              <div className="pic"><img loading="lazy" decoding="async" src={a.image} alt={a.alt} /></div>
              <div className="b"><span className="t">{a.categorie}</span><h3>{a.titre}</h3><p>{a.resume}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
