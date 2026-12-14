import { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULTS } from './defaults';

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const SUPABASE_OK = !!(SUPABASE_URL && SUPABASE_KEY);

export const CACHE = 'avia-contenus';
const Ctx = createContext(DEFAULTS);

/** Superpose les contenus enregistrés aux contenus par défaut, section par section. */
export function mergeContent(saved = {}) {
  const out = {};
  for (const k of Object.keys(DEFAULTS)) {
    const v = saved[k];
    out[k] = v && typeof v === 'object' && !Array.isArray(v) ? { ...DEFAULTS[k], ...v } : DEFAULTS[k];
  }
  return out;
}

export const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE)) || {}; } catch { return {}; } };

/** Lit les contenus publics (sans bibliothèque, pour garder le site léger). */
export async function fetchSaved() {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/contenus?select=cle,valeur`, {
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY },
  });
  if (!r.ok) throw new Error('Supabase ' + r.status);
  return Object.fromEntries((await r.json()).map(row => [row.cle, row.valeur]));
}

export function ContentProvider({ children }) {
  const [data, setData] = useState(() => mergeContent(readCache()));
  useEffect(() => {
    if (!SUPABASE_OK) return;
    let live = true;
    fetchSaved()
      .then(saved => {
        try { localStorage.setItem(CACHE, JSON.stringify(saved)); } catch { /* stockage plein ou bloqué */ }
        if (live) setData(mergeContent(saved));
      })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>;
}

export const useContent = key => useContext(Ctx)[key];

/** Lien WhatsApp avec le numéro géré dans l'admin. */
export function useWhatsApp() {
  const g = useContent('general');
  return (text = g.defaultMsg) => `https://wa.me/${g.phone}?text=${encodeURIComponent(text)}`;
}

/** Articles visibles sur le site (les brouillons restent dans l'admin). */
export const useArticles = () => useContent('articles').liste.filter(a => a.publie !== false);

/** Retire scripts et attributs d'événement d'un contenu HTML d'article. */
export function cleanHtml(html = '') {
  if (typeof DOMParser === 'undefined') return html;
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  doc.querySelectorAll('script,style,iframe,object,embed,form').forEach(n => n.remove());
  doc.querySelectorAll('*').forEach(n => {
    for (const at of [...n.attributes]) {
      if (/^on/i.test(at.name) || (/^(href|src)$/i.test(at.name) && /^\s*javascript:/i.test(at.value))) n.removeAttribute(at.name);
    }
  });
  return doc.body.firstChild.innerHTML;
}
