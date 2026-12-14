import { useEffect, useRef, useState } from 'react';
import { ImageField, Text, move } from './fields';

const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/['’]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

const BLANK = { slug: '', titre: '', categorie: 'Conseils', image: '', alt: '', resume: '', contenu: '<p></p>', publie: false };

/* ---------- Éditeur de texte simple (sans HTML à écrire) ---------- */

function RichText({ value, onChange }) {
  const box = useRef(null);
  const [html, setHtml] = useState(false);
  // on ne réécrit le contenu que s'il vient d'ailleurs (changement d'article, mode HTML)
  useEffect(() => { if (box.current && box.current.innerHTML !== value) box.current.innerHTML = value || ''; }, [value, html]);
  const emit = () => onChange(box.current.innerHTML);
  const cmd = (c, arg) => { box.current.focus(); document.execCommand(c, false, arg); emit(); };
  const link = () => { const u = prompt('Adresse du lien (https://…)'); if (u) cmd('createLink', u); };
  const tools = [
    ['P', 'Paragraphe', () => cmd('formatBlock', '<p>')],
    ['Titre', 'Intertitre', () => cmd('formatBlock', '<h2>')],
    ['G', 'Gras', () => cmd('bold'), { fontWeight: 700 }],
    ['I', 'Italique', () => cmd('italic'), { fontStyle: 'italic' }],
    ['• Liste', 'Liste à puces', () => cmd('insertUnorderedList')],
    ['1. Liste', 'Liste numérotée', () => cmd('insertOrderedList')],
    ['« »', 'Citation', () => cmd('formatBlock', '<blockquote>')],
    ['Lien', 'Ajouter un lien', link],
    ['Effacer', 'Retirer la mise en forme', () => cmd('removeFormat')],
  ];
  return (
    <div className="f">
      <label>Texte de l’article</label>
      <div className="rte">
        <div className="tools" role="toolbar" aria-label="Mise en forme">
          {!html && tools.map(([t, title, fn, st]) => <button type="button" key={title} title={title} style={st} onMouseDown={e => e.preventDefault()} onClick={fn}>{t}</button>)}
          <button type="button" className="sw" onClick={() => setHtml(h => !h)}>{html ? 'Éditeur visuel' : 'HTML'}</button>
        </div>
        {html
          ? <textarea className="code" rows={18} value={value} onChange={e => onChange(e.target.value)} aria-label="Code HTML de l’article" />
          : <div ref={box} className="prose-ed" contentEditable suppressContentEditableWarning onInput={emit}
              onPaste={e => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); emit(); }} />}
      </div>
      <small>Astuce : le collage se fait en texte simple ; utilisez les boutons pour les titres, listes et citations.</small>
    </div>
  );
}

/* ---------- Liste + formulaire ---------- */

export default function Articles({ value, onChange, demo }) {
  const list = value.liste;
  const [sel, setSel] = useState(null);
  const setList = l => onChange({ ...value, liste: l });
  const cur = sel != null ? list[sel] : null;
  const set = (k, v) => setList(list.map((a, i) => {
    if (i !== sel) return a;
    const n = { ...a, [k]: v };
    if (k === 'titre' && (!a.slug || a.slug === slugify(a.titre))) n.slug = slugify(v);
    return n;
  }));
  const cats = [...new Set(list.map(a => a.categorie).filter(Boolean))];
  const dupe = cur && list.some((a, i) => i !== sel && a.slug === cur.slug);

  if (cur) return (
    <div className="aed">
      <button type="button" className="back" onClick={() => setSel(null)}>← Tous les articles</button>
      <div className="grid2">
        <Text label="Titre" value={cur.titre} onChange={v => set('titre', v)} />
        <Text label="Catégorie" value={cur.categorie} onChange={v => set('categorie', v)} list="cats" hint="Choisissez une catégorie existante ou tapez-en une nouvelle." />
        <datalist id="cats">{cats.map(c => <option key={c} value={c} />)}</datalist>
      </div>
      <Text label="Adresse de la page" value={cur.slug} onChange={v => set('slug', slugify(v))}
        hint={dupe ? '⚠ Cette adresse est déjà utilisée par un autre article.' : `avia-prestige.vercel.app/blog/${cur.slug || '…'}`} />
      <Text label="Résumé (affiché sur les cartes du blog)" area rows={2} value={cur.resume} onChange={v => set('resume', v)} />
      <div className="grid2">
        <ImageField label="Photo de couverture" value={cur.image} onChange={v => set('image', v)} demo={demo} />
        <Text label="Description de la photo" hint="Pour l’accessibilité et Google." value={cur.alt} onChange={v => set('alt', v)} />
      </div>
      <RichText key={sel} value={cur.contenu} onChange={v => set('contenu', v)} />
      <label className="check"><input type="checkbox" checked={cur.publie !== false} onChange={e => set('publie', e.target.checked)} /> Publié (décochez pour garder en brouillon)</label>
    </div>
  );

  return (
    <div className="alist">
      <div className="row between">
        <p className="muted" style={{ margin: 0 }}>Le premier article publié est affiché « à la une ». Utilisez les flèches pour changer l’ordre.</p>
        <button type="button" className="btn2" onClick={() => { setList([{ ...BLANK }, ...list]); setSel(0); }}>+ Nouvel article</button>
      </div>
      {list.map((a, i) => (
        <div className="arow" key={i}>
          <div className="athumb">{a.image ? <img src={a.image} alt="" /> : null}</div>
          <button type="button" className="ainfo" onClick={() => setSel(i)}>
            <strong>{a.titre || 'Sans titre'}</strong>
            <span>{a.categorie}{a.publie === false ? ' · Brouillon' : ''}</span>
          </button>
          <span className="row">
            <button type="button" className="ib" title="Monter" disabled={i === 0} onClick={() => setList(move(list, i, -1))}>↑</button>
            <button type="button" className="ib" title="Descendre" disabled={i === list.length - 1} onClick={() => setList(move(list, i, 1))}>↓</button>
            <button type="button" className="btn2 ghost" onClick={() => setSel(i)}>Modifier</button>
            <button type="button" className="ib del" title="Supprimer" onClick={() => confirm(`Supprimer « ${a.titre || 'Sans titre'} » ?`) && setList(list.filter((_, j) => j !== i))}>×</button>
          </span>
        </div>
      ))}
    </div>
  );
}
