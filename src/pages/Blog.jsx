import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readTime } from '../data/articles';
import { useArticles, useContent } from '../content/store';
import { Reveal } from '../motion';
import MiniBox from '../components/MiniBox';
import PostCard from '../components/PostCard';
import { Arrow } from '../components/icons';

const CUBES = [
  { pos: { right: '10%', top: '34%', animationDelay: '-1s' }, box: { s: '84px', bc: '#EFE6D6', rc: '#B8892F', d: '18s' } },
  { pos: { right: '26%', top: '22%', animationDelay: '-3s' }, box: { s: '46px', bc: '#4A1C24', rc: '#D4B47E', d: '13s' } },
  { pos: { right: '20%', top: '60%', animationDelay: '-2s' }, box: { s: '58px', bc: '#2A241E', rc: '#D4B47E', d: '21s' } },
];

export default function Blog() {
  const ARTICLES = useArticles(), c = useContent('blog');
  const CATS = ['Tous', ...new Set(ARTICLES.map(a => a.categorie))];
  const [cat, setCat] = useState('Tous');
  useEffect(() => { document.title = 'Blog · Avia Prestige'; }, []);
  const [first, ...rest] = ARTICLES;
  const showFirst = !!first && (cat === 'Tous' || cat === first.categorie);
  const posts = rest.filter(a => cat === 'Tous' || a.categorie === cat);

  return (
    <>
      <section className="pagehead">
        <div className="cube-field" aria-hidden="true">
          {CUBES.map((c, i) => <div className="mw" style={c.pos} key={i}><MiniBox {...c.box} /></div>)}
        </div>
        <div className="wrap" style={{ position: 'relative' }}>
          <span className="eyebrow">Le journal</span>
          <h1 className="serif">{c.titre} <em>{c.titreEm}</em></h1>
          <p>{c.intro}</p>
        </div>
      </section>
      <div className="wrap">
        <div className="filters" role="group" aria-label="Filtrer par catégorie">
          {CATS.map(c => <button type="button" key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        {showFirst && (
          <Reveal as={Link} to={`/blog/${first.slug}`} className="featured" tilt={4}>
            <div className="pic"><img src={first.image} alt={first.alt} /></div>
            <div className="txt">
              <span className="btag">À la une · {first.categorie}</span>
              <h2 className="serif">{first.titre}</h2>
              <p>{first.resume}</p>
              <span className="bmeta">{readTime(first)}</span>
              <span><span className="btn btn-gold">Lire l’article <Arrow size={18} /></span></span>
            </div>
          </Reveal>
        )}
        <div className="bgrid">
          {posts.map((a, i) => <PostCard key={a.slug} a={a} delay={(i % 3) * 90} />)}
          {posts.length === 0 && !showFirst && <p className="empty">Aucun article dans cette catégorie pour le moment.</p>}
        </div>
      </div>
    </>
  );
}
