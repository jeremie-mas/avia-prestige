import { useEffect, useRef, useState } from 'react';
import { ARTICLES, PHOTOS } from '../data/articles';
import { Reveal, Title } from '../motion';
import { Link } from 'react-router-dom';
import SectionLink from '../components/SectionLink';
import { Arrow } from '../components/icons';

export function SurMesure() {
  return (
    <section className="dark" id="sur-mesure">
      <div className="wrap split">
        <Reveal className="photo" tilt={7}>
          <img loading="lazy" decoding="async" src={PHOTOS.atelier} alt="Mains nouant un ruban de satin autour d’un coffret" />
          <div className="badge"><span>Chaque coffret est assemblé et emballé à la main, avec soin.</span></div>
        </Reveal>
        <Reveal>
          <span className="eyebrow">05 / Sur-mesure</span>
          <Title style={{ marginTop: 16 }}>Un coffret<br /><em>à vos couleurs</em></Title>
          <p className="lead">Parce que chaque relation est unique, nous créons des coffrets qui reflètent votre image et transmettent parfaitement votre message.</p>
          <ul className="chips">
            {['Emballage personnalisé', 'Intégration de votre logo', 'Sélection des produits', 'Message personnalisé', 'Couleurs de votre entreprise'].map(c => <li key={c}>{c}</li>)}
          </ul>
          <SectionLink to="contact" className="btn btn-gold">Imaginer mon coffret <Arrow /></SectionLink>
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  ['Exprimez votre besoin', 'L’occasion, le nombre de coffrets et votre budget.'],
  ['Imaginons ensemble', 'Nous vous proposons une composition adaptée.'],
  ['Nous préparons', 'Chaque création est assemblée et emballée avec soin.'],
  ['Vous offrez', 'Vos coffrets sont prêts à être remis.'],
];
const STRIP = [[PHOTOS.prestige, 'Composition gourmande dans un coffret ivoire'], [PHOTOS.celebration, 'Coffrets de célébration'], [PHOTOS.corporate, 'Coffret exécutif'], [PHOTOS.hero, 'Coffret noir et ruban champagne']];

export function Steps() {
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
          <div><span className="eyebrow">06 / Déroulé</span><Title>Comment<br /><em>ça se passe</em></Title></div>
          <p>Un accompagnement simple et attentif, à chaque instant de votre projet.</p>
        </Reveal>
        <ol className="steps">
          {STEPS.map(([s, t], i) => (
            <Reveal as="li" key={s} delay={i * 80} tabIndex={0} className={flipped[i] ? 'flipped' : ''} onClick={() => setFlipped(f => ({ ...f, [i]: !f[i] }))}>
              <div className="flip">
                <div className="face front"><strong>{s}</strong><em>Survolez pour en savoir plus</em></div>
                <div className="face back"><strong>{s}</strong><span>{t}</span></div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="strip">
          {STRIP.map(([src, alt], i) => <img key={i} ref={el => { imgs.current[i] = el; }} loading="lazy" decoding="async" src={src} alt={alt} />)}
        </Reveal>
      </div>
    </section>
  );
}

export function Journal() {
  return (
    <section className="journal" id="journal">
      <div className="wrap">
        <Reveal className="head">
          <div><span className="eyebrow">Le blog</span><Title>Conseils &amp;<br /><em>idées cadeaux</em></Title></div>
          <Link to="/blog" className="btn btn-dark">Tous les articles</Link>
        </Reveal>
        <div className="jgrid">
          {ARTICLES.slice(0, 3).map((a, i) => (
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
