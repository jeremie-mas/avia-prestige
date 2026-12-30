import { useEffect, useId, useRef, useState } from 'react';
import { BUCKET, supabase } from './supabase';

/* ---------- Champs simples ---------- */

export function Text({ label, hint, value, onChange, area, rows = 3, wide, ...props }) {
  const id = useId();
  return (
    <div className={'f' + (wide ? ' wide' : '')}>
      <label htmlFor={id}>{label}</label>
      {area
        ? <textarea id={id} rows={rows} value={value ?? ''} onChange={e => onChange(e.target.value)} {...props} />
        : <input id={id} type="text" value={value ?? ''} onChange={e => onChange(e.target.value)} {...props} />}
      {hint && <small>{hint}</small>}
    </div>
  );
}

/** Liste de petits textes (mots du bandeau, options…). */
export function Strings({ label, hint, value = [], onChange, min = 1 }) {
  const set = (i, v) => onChange(value.map((x, j) => (j === i ? v : x)));
  return (
    <div className="f">
      <label>{label}</label>
      {hint && <small>{hint}</small>}
      <div className="strings">
        {value.map((s, i) => (
          <div className="srow" key={i}>
            <input type="text" value={s} aria-label={`${label} ${i + 1}`} onChange={e => set(i, e.target.value)} />
            <button type="button" className="ib" title="Monter" disabled={i === 0} onClick={() => onChange(move(value, i, -1))}>↑</button>
            <button type="button" className="ib" title="Descendre" disabled={i === value.length - 1} onClick={() => onChange(move(value, i, 1))}>↓</button>
            <button type="button" className="ib del" title="Supprimer" disabled={value.length <= min} onClick={() => onChange(value.filter((_, j) => j !== i))}>×</button>
          </div>
        ))}
      </div>
      <button type="button" className="add" onClick={() => onChange([...value, ''])}>+ Ajouter</button>
    </div>
  );
}

export const move = (arr, i, d) => {
  const a = [...arr], j = i + d;
  if (j < 0 || j >= a.length) return a;
  [a[i], a[j]] = [a[j], a[i]];
  return a;
};

/* ---------- Images ---------- */

const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Réduit la photo (2000 px max) et la convertit avant l'envoi (WebP si elle peut être transparente, sinon JPEG). */
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const ctx = c.getContext('2d');
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise(res => c.toBlob(b => res(b || file), file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp', 0.85));
}

export async function uploadImage(file) {
  const blob = await shrink(file);
  const base = slugify(file.name.replace(/\.[^.]+$/, '')) || 'photo';
  const path = `${Date.now()}-${base}.${{ 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/png': 'png' }[blob.type] || file.name.split('.').pop()}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: blob.type, cacheControl: '31536000' });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

function Library({ onPick, onClose }) {
  const [files, setFiles] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    supabase.storage.from(BUCKET).list('', { limit: 200, sortBy: { column: 'created_at', order: 'desc' } })
      .then(({ data, error }) => { if (error) setErr(error.message); else setFiles(data.filter(f => f.id)); });
  }, []);
  const url = name => supabase.storage.from(BUCKET).getPublicUrl(name).data.publicUrl;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Photos envoyées" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="mbox">
        <div className="mhead"><strong>Photos déjà envoyées</strong><button type="button" className="ib" onClick={onClose} aria-label="Fermer">×</button></div>
        {err && <p className="msg err">{err}</p>}
        {!files && !err && <p className="muted">Chargement…</p>}
        {files && files.length === 0 && <p className="muted">Aucune photo pour l’instant.</p>}
        <div className="lib">
          {files?.map(f => (
            <button type="button" key={f.name} onClick={() => { onPick(url(f.name)); onClose(); }}>
              <img src={url(f.name)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ImageField({ label = 'Photo', value, onChange, demo }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [lib, setLib] = useState(false);
  const pick = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true); setErr('');
    try { onChange(await uploadImage(file)); } catch (x) { setErr('Envoi impossible : ' + (x.message || x)); }
    setBusy(false);
  };
  return (
    <div className="f">
      <label>{label}</label>
      <div className="img">
        <div className="thumb">{value ? <img src={value} alt="" /> : <span>Aucune photo</span>}</div>
        <div className="imgside">
          {!demo && (
            <div className="row">
              <button type="button" className="btn2" disabled={busy} onClick={() => input.current.click()}>{busy ? 'Envoi…' : 'Envoyer une photo'}</button>
              <button type="button" className="btn2 ghost" onClick={() => setLib(true)}>Photos envoyées</button>
              {value && <button type="button" className="btn2 ghost" onClick={() => onChange('')}>Retirer</button>}
            </div>
          )}
          <input type="url" placeholder="…ou coller l’adresse d’une image" value={value ?? ''} onChange={e => onChange(e.target.value)} aria-label={label + ' (adresse)'} />
          {demo && <small>Mode démo : l’envoi de photos sera disponible une fois Supabase configuré.</small>}
          {err && <small className="err">{err}</small>}
        </div>
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={pick} />
      {lib && <Library onPick={onChange} onClose={() => setLib(false)} />}
    </div>
  );
}

/* ---------- Listes d'éléments (cartes, étapes, questions…) ---------- */

export function Items({ label, hint, value = [], onChange, fields, fixed, min = 1, max = 30, title, blank, demo }) {
  const set = (i, k, v) => onChange(value.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <div className="f">
      <label>{label}</label>
      {hint && <small>{hint}</small>}
      <div className="fitems">
        {value.map((it, i) => (
          <div className="item" key={i}>
            <div className="ihead">
              <strong>{title ? title(it, i) : `#${i + 1}`}</strong>
              <span className="row">
                <button type="button" className="ib" title="Monter" disabled={i === 0} onClick={() => onChange(move(value, i, -1))}>↑</button>
                <button type="button" className="ib" title="Descendre" disabled={i === value.length - 1} onClick={() => onChange(move(value, i, 1))}>↓</button>
                {!fixed && <button type="button" className="ib del" title="Supprimer" disabled={value.length <= min} onClick={() => confirm('Supprimer cet élément ?') && onChange(value.filter((_, j) => j !== i))}>×</button>}
              </span>
            </div>
            <div className="igrid">
              {fields.map(fd => <Field key={fd.k} fd={fd} value={it[fd.k]} onChange={v => set(i, fd.k, v)} demo={demo} />)}
            </div>
          </div>
        ))}
      </div>
      {!fixed && value.length < max && <button type="button" className="add" onClick={() => onChange([...value, { ...blank }])}>+ Ajouter</button>}
    </div>
  );
}

/** Choisit le bon champ selon sa description dans le schéma. */
export function Field({ fd, value, onChange, demo }) {
  switch (fd.type) {
    case 'area': return <Text label={fd.label} hint={fd.hint} area rows={fd.rows} value={value} onChange={onChange} />;
    case 'color': return <Text label={fd.label} hint={fd.hint} type="color" value={value || '#2B2724'} onChange={onChange} />;
    case 'image': return <ImageField label={fd.label} value={value} onChange={onChange} demo={demo} />;
    case 'strings': return <Strings label={fd.label} hint={fd.hint} value={value} onChange={onChange} />;
    case 'items': return <Items {...fd} value={value} onChange={onChange} demo={demo} />;
    default: return <Text label={fd.label} hint={fd.hint} value={value} onChange={onChange} placeholder={fd.placeholder} wide={fd.wide} />;
  }
}
