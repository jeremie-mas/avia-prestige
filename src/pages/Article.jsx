import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { readTime } from '../data/articles';
import { cleanHtml, useArticles } from '../content/store';
import { REDUCE, Reveal } from '../motion';
import SectionLink from '../components/SectionLink';
import PostCard from '../components/PostCard';
import { ArrowLeft } from '../components/icons';
import NotFound from './NotFound';

export default function Article() {
  const { slug } = useParams();
  const ARTICLES = useArticles();
  const a = ARTICLES.find(x => x.slug === slug);
  const cover = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!a) return;
    document.title = a.titre + ' · Avia Prestige';
    document.querySelector('meta[name="description"]')?.setAttribute('content', a.resume);
  }, [a]);

  // la couverture bascule en 3D au défilement
  useEffect(() => {
    if (REDUCE || !cover.current) return;
    const onScroll = () => {
      const k = Math.min(1, scrollY / 600);
      cover.current.style.transform = `rotateX(${k * 10}deg) scale(${1 - k * 0.04})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [a]);

  if (!a) return <NotFound />;

  const url = typeof location !== 'undefined' ? location.href : '';
  const copy = () => navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });

  return (
    <>
      <article>
        <div className="art-head">
          <div className="inner">
            <Link className="back" to="/blog"><ArrowLeft size={16} />Tous les articles</Link>
            <span className="btag">{a.categorie}</span>
            <h1 className="serif">{a.titre}</h1>
            <span className="bmeta">{readTime(a)}</span>
          </div>
        </div>
        <div style={{ background: 'linear-gradient(var(--ink) 50%, var(--cream) 50%)' }}>
          <figure className="cover" style={{ marginTop: 0 }}><img ref={cover} src={a.image} alt={a.alt} /></figure>
        </div>
        <div className="art-body">
          <div className="prose" dangerouslySetInnerHTML={{ __html: cleanHtml(a.contenu) }} />
          <div className="share">
            <span>Partager :</span>
            <a href={'https://wa.me/?text=' + encodeURIComponent(a.titre + ' ' + url)} target="_blank" rel="noopener">WhatsApp</a>
            <a href={'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)} target="_blank" rel="noopener">LinkedIn</a>
            <button type="button" onClick={copy}>{copied ? 'Lien copié' : 'Copier le lien'}</button>
          </div>
          <div className="wrap">
            <Reveal className="cta-box">
              <div><h3>Un projet de coffrets ?</h3><p>Décrivez votre besoin, nous revenons vers vous avec une proposition.</p></div>
              <SectionLink className="btn btn-gold" to="contact">Demander un devis</SectionLink>
            </Reveal>
          </div>
        </div>
      </article>
      <section className="related">
        <div className="wrap">
          <span className="eyebrow">À lire aussi</span>
          <h2 className="serif" style={{ fontSize: 'clamp(34px,4vw,52px)', margin: '14px 0 40px' }}>D’autres <em>articles</em></h2>
          <div className="bgrid">
            {ARTICLES.filter(x => x !== a).slice(0, 3).map((x, i) => <PostCard key={x.slug} a={x} delay={i * 90} />)}
          </div>
        </div>
      </section>
    </>
  );
}
