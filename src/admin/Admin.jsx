import { useEffect, useMemo, useState } from 'react';
import { DEFAULTS } from '../content/defaults';
import { CACHE, SUPABASE_OK, fetchSaved, mergeContent, readCache } from '../content/store';
import { Field } from './fields';
import Articles from './Articles';
import { supabase } from './supabase';
import './admin.css';

const T = { k: 'titre', label: 'Titre (1re ligne)' };
const TE = { k: 'titreEm', label: 'Titre (2e ligne, en italique)' };
const INTRO = { k: 'intro', label: 'Texte d’introduction', type: 'area' };
const TT = [{ k: 'titre', label: 'Titre' }, { k: 'texte', label: 'Texte', type: 'area', rows: 2 }];

/* Ce qui se modifie dans chaque section du site. */
const SECTIONS = [
  { key: 'general', label: 'Coordonnées', group: 'Général', desc: 'Numéro WhatsApp, ville, réseaux sociaux : repris partout sur le site.', fields: [
    { k: 'phone', label: 'Numéro WhatsApp (chiffres uniquement, avec l’indicatif)', hint: 'Exemple : 22890095352. Utilisé pour les liens WhatsApp.' },
    { k: 'phoneLabel', label: 'Numéro tel qu’il s’affiche', hint: 'Exemple : +228 90 09 53 52' },
    { k: 'city', label: 'Ville' },
    { k: 'defaultMsg', label: 'Message WhatsApp pré-rempli', type: 'area', rows: 2 },
    { k: 'footerText', label: 'Texte du pied de page', type: 'area', rows: 2 },
    { k: 'instagram', label: 'Lien Instagram', placeholder: 'https://instagram.com/…', hint: 'Laissez vide pour masquer l’icône.' },
    { k: 'facebook', label: 'Lien Facebook', placeholder: 'https://facebook.com/…' },
    { k: 'linkedin', label: 'Lien LinkedIn', placeholder: 'https://linkedin.com/company/…' },
  ] },
  { key: 'hero', label: 'En-tête', group: 'Accueil', desc: 'Le grand visuel en haut de la page d’accueil.', fields: [
    { k: 'eyebrow', label: 'Petit texte au-dessus du titre' }, T, TE,
    { k: 'texte', label: 'Texte', type: 'area' },
    { k: 'image', label: 'Photo de fond', type: 'image' },
    { k: 'alt', label: 'Description de la photo' },
    { k: 'atouts', label: 'Les 3 atouts', type: 'items', fixed: true, fields: TT, title: a => a.titre },
  ] },
  { key: 'bandeau', label: 'Bandeau défilant', group: 'Accueil', desc: 'Les mots qui défilent sous l’en-tête.', fields: [
    { k: 'mots', label: 'Mots', type: 'strings' },
  ] },
  { key: 'collections', label: 'Collections', group: 'Accueil', desc: 'Les 6 grandes cartes de collections.', fields: [
    T, TE, INTRO,
    { k: 'cartes', label: 'Les 6 collections', hint: 'Les cartes 4 et 5 mènent à la vitrine, la 6e à la section Sur-mesure.', type: 'items', fixed: true, title: c => c.titre,
      fields: [{ k: 'tag', label: 'Étiquette' }, { k: 'titre', label: 'Nom' }, { k: 'texte', label: 'Texte', type: 'area', rows: 2 }, { k: 'image', label: 'Photo', type: 'image' }] },
  ] },
  { key: 'themes', label: 'Formes & paniers', group: 'Accueil', desc: 'La vitrine animée : box de toutes formes et paniers.', fields: [
    T, TE, INTRO,
    { k: 'coffrets', label: 'Modèles de la vitrine', hint: 'Entre 3 et 10 modèles. Le fond de la section prend la couleur du modèle affiché. Pour un bel effet, utilisez une photo détourée (PNG à fond transparent).', type: 'items', min: 3, max: 10, title: c => c.titre,
      blank: { tag: '', titre: 'Nouveau modèle', texte: '', couleur: '#2B2724', prix: 'Prix sur devis', image: '', alt: '' },
      fields: [{ k: 'tag', label: 'Forme (bouton)' }, { k: 'titre', label: 'Nom' }, { k: 'texte', label: 'Texte', type: 'area', rows: 2 }, { k: 'couleur', label: 'Couleur du fond (plutôt foncée)', type: 'color' }, { k: 'prix', label: 'Prix', placeholder: 'Prix sur devis' }, { k: 'image', label: 'Photo', type: 'image' }, { k: 'alt', label: 'Description de la photo' }] },
    { k: 'formats', label: 'Les 3 encadrés sous la vitrine', type: 'items', fixed: true, fields: TT, title: f => f.titre },
  ] },
  { key: 'savoirFaire', label: 'Savoir-faire', group: 'Accueil', desc: 'La scène où le coffret s’ouvre au défilement.', fields: [
    T, TE,
    { k: 'etapes', label: 'Les 4 étapes', type: 'items', fixed: true, fields: TT, title: e => e.titre },
  ] },
  { key: 'surMesure', label: 'Sur-mesure', group: 'Accueil', fields: [
    T, TE, { k: 'texte', label: 'Texte', type: 'area' },
    { k: 'image', label: 'Photo', type: 'image' }, { k: 'alt', label: 'Description de la photo' },
    { k: 'badge', label: 'Texte sur la photo', type: 'area', rows: 2 },
    { k: 'points', label: 'Points forts (pastilles)', type: 'strings' },
  ] },
  { key: 'deroule', label: 'Comment ça se passe', group: 'Accueil', fields: [
    T, TE, INTRO,
    { k: 'etapes', label: 'Les 4 étapes', type: 'items', fixed: true, fields: TT, title: e => e.titre },
    { k: 'galerie', label: 'Les 4 photos de la galerie', type: 'items', fixed: true, title: (g, i) => 'Photo ' + (i + 1),
      fields: [{ k: 'image', label: 'Photo', type: 'image' }, { k: 'alt', label: 'Description', wide: true }] },
  ] },
  { key: 'faq', label: 'Questions fréquentes', group: 'Accueil', fields: [
    T, TE, INTRO,
    { k: 'questions', label: 'Questions', type: 'items', title: q => q.q, blank: { q: 'Nouvelle question ?', r: '' },
      fields: [{ k: 'q', label: 'Question', wide: true }, { k: 'r', label: 'Réponse', type: 'area' }] },
  ] },
  { key: 'contact', label: 'Contact & devis', group: 'Accueil', fields: [
    T, TE, INTRO,
    { k: 'options', label: 'Choix du menu « Collection » du formulaire', type: 'strings' },
  ] },
  { key: 'blog', label: 'Page Blog', group: 'Blog', desc: 'L’en-tête de la page /blog.', fields: [
    { k: 'titre', label: 'Titre' }, { k: 'titreEm', label: 'Fin du titre (en italique)' }, INTRO,
  ] },
  { key: 'articles', label: 'Articles', group: 'Blog', desc: 'Écrire, modifier, publier ou retirer des articles.' },
];

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- Connexion ---------- */

function Login({ onDone }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pass });
    setBusy(false);
    if (error) setMsg({ err: true, t: error.message === 'Invalid login credentials' ? 'E-mail ou mot de passe incorrect.' : error.message });
    else onDone();
  };
  const reset = async () => {
    if (!email.trim()) { setMsg({ err: true, t: 'Indiquez d’abord votre e-mail.' }); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin + '/admin' });
    setMsg(error ? { err: true, t: error.message } : { t: 'Un lien pour choisir un nouveau mot de passe vient de vous être envoyé.' });
  };
  return (
    <div className="login">
      <form onSubmit={submit} className="lbox">
        <div className="brand"><b>Avia</b><small>Prestige</small></div>
        <h1>Espace d’administration</h1>
        <div className="f"><label htmlFor="em">E-mail</label><input id="em" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required /></div>
        <div className="f"><label htmlFor="pw">Mot de passe</label><input id="pw" type="password" autoComplete="current-password" value={pass} onChange={e => setPass(e.target.value)} required /></div>
        {msg && <p className={'msg' + (msg.err ? ' err' : '')} role="status">{msg.t}</p>}
        <button className="btn2 big" disabled={busy}>{busy ? 'Connexion…' : 'Se connecter'}</button>
        <button type="button" className="link" onClick={reset}>Mot de passe oublié ?</button>
        <a className="link" href="/">← Retour au site</a>
      </form>
    </div>
  );
}

function NewPassword({ onDone }) {
  const [pass, setPass] = useState('');
  const [msg, setMsg] = useState(null);
  const submit = async e => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password: pass });
    if (error) setMsg(error.message); else onDone();
  };
  return (
    <div className="login">
      <form onSubmit={submit} className="lbox">
        <h1>Nouveau mot de passe</h1>
        <div className="f"><label htmlFor="np">Mot de passe (8 caractères minimum)</label><input id="np" type="password" minLength={8} autoComplete="new-password" value={pass} onChange={e => setPass(e.target.value)} required /></div>
        {msg && <p className="msg err">{msg}</p>}
        <button className="btn2 big">Enregistrer</button>
      </form>
    </div>
  );
}

/* ---------- Espace admin ---------- */

export default function Admin() {
  const demo = !SUPABASE_OK;
  const [session, setSession] = useState(undefined);
  const [allowed, setAllowed] = useState(null);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    document.title = 'Admin · Avia Prestige';
    const m = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex, nofollow' });
    document.head.append(m);
    return () => m.remove();
  }, []);
  useEffect(() => {
    if (demo) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((ev, s) => { setSession(s); if (ev === 'PASSWORD_RECOVERY') setRecovery(true); });
    return () => data.subscription.unsubscribe();
  }, [demo]);
  useEffect(() => {
    if (!session) { setAllowed(null); return; }
    supabase.from('admins').select('email').then(({ data, error }) => setAllowed(!error && data.length > 0));
  }, [session]);

  if (demo) return <Editor demo />;
  if (session === undefined) return <div className="adm-load">Chargement…</div>;
  if (recovery && session) return <NewPassword onDone={() => setRecovery(false)} />;
  if (!session) return <Login onDone={() => {}} />;
  if (allowed === null) return <div className="adm-load">Vérification des droits…</div>;
  if (!allowed) return (
    <div className="login"><div className="lbox">
      <h1>Accès refusé</h1>
      <p className="muted">Le compte {session.user.email} n’est pas dans la liste des administrateurs (table « admins » dans Supabase).</p>
      <button className="btn2 big" onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
    </div></div>
  );
  return <Editor user={session.user} />;
}

function Editor({ demo, user }) {
  const [saved, setSaved] = useState(() => mergeContent(readCache()));
  const [draft, setDraft] = useState(saved);
  const [cur, setCur] = useState(() => (location.hash.slice(1) in DEFAULTS ? location.hash.slice(1) : 'general'));
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);
  const [menu, setMenu] = useState(false);

  // dernière version en ligne
  useEffect(() => {
    if (demo) return;
    fetchSaved().then(s => { const m = mergeContent(s); setSaved(m); setDraft(m); }).catch(() => say('Impossible de lire les contenus en ligne.', true));
  }, [demo]);

  const dirty = useMemo(() => Object.keys(DEFAULTS).filter(k => !same(saved[k], draft[k])), [saved, draft]);
  useEffect(() => {
    const warn = e => { if (dirty.length) { e.preventDefault(); e.returnValue = ''; } };
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [dirty.length]);

  const say = (t, err) => { setToast({ t, err }); setTimeout(() => setToast(null), 4000); };
  const go = k => { setCur(k); setMenu(false); history.replaceState(null, '', '#' + k); scrollTo(0, 0); };
  const sec = SECTIONS.find(s => s.key === cur);
  const val = draft[cur];
  const setVal = v => setDraft(d => ({ ...d, [cur]: v }));

  const check = () => {
    if (cur === 'articles') {
      const slugs = val.liste.map(a => a.slug);
      if (slugs.some(s => !s)) return 'Chaque article doit avoir un titre et une adresse.';
      if (new Set(slugs).size !== slugs.length) return 'Deux articles ont la même adresse de page.';
    }
    if (cur === 'general' && !/^\d{8,15}$/.test(val.phone)) return 'Le numéro WhatsApp doit contenir uniquement des chiffres (8 à 15), avec l’indicatif.';
    return null;
  };

  const save = async () => {
    const problem = check();
    if (problem) { say(problem, true); return; }
    setBusy(true);
    try {
      if (!demo) {
        const { error } = await supabase.from('contenus').upsert({ cle: cur, valeur: draft[cur], maj: new Date().toISOString(), maj_par: user.email });
        if (error) throw error;
      }
      const next = { ...saved, [cur]: draft[cur] };
      setSaved(next);
      const cache = readCache(); cache[cur] = draft[cur];
      try { localStorage.setItem(CACHE, JSON.stringify(cache)); } catch { /* ignoré */ }
      say(demo ? 'Enregistré dans ce navigateur (mode démo).' : 'Enregistré : le site est à jour.');
    } catch (e) {
      say('Échec de l’enregistrement : ' + (e.message || e), true);
    }
    setBusy(false);
  };

  const groups = [...new Set(SECTIONS.map(s => s.group))];
  const isDirty = dirty.includes(cur);

  return (
    <div className="adm">
      <aside className={menu ? 'open' : undefined}>
        <div className="brand"><b>Avia</b><small>Prestige · Admin</small></div>
        <nav aria-label="Sections">
          {groups.map(g => (
            <div key={g}>
              <h4>{g}</h4>
              {SECTIONS.filter(s => s.group === g).map(s => (
                <button type="button" key={s.key} className={s.key === cur ? 'on' : undefined} aria-current={s.key === cur ? 'page' : undefined} onClick={() => go(s.key)}>
                  {s.label}{dirty.includes(s.key) && <i title="Modifications non enregistrées" />}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="aside-foot">
          <a href="/" target="_blank" rel="noopener">Voir le site ↗</a>
          {user && <><span title={user.email}>{user.email}</span><button type="button" className="link" onClick={() => supabase.auth.signOut()}>Se déconnecter</button></>}
        </div>
      </aside>
      <div className="main">
        {demo && <div className="demo">Mode démo : Supabase n’est pas encore relié au site. Les modifications restent dans ce navigateur et ne changent pas le site en ligne.</div>}
        <div className="top">
          <button type="button" className="ib menu" aria-label="Menu" onClick={() => setMenu(m => !m)}>☰</button>
          <div>
            <span className="grp">{sec.group}</span>
            <h1>{sec.label}</h1>
            {sec.desc && <p className="muted desc">{sec.desc}</p>}
          </div>
          <div className="actions">
            {isDirty && <button type="button" className="btn2 ghost" onClick={() => setDraft(d => ({ ...d, [cur]: saved[cur] }))}>Annuler</button>}
            <button type="button" className="btn2" disabled={!isDirty || busy} onClick={save}>{busy ? 'Enregistrement…' : isDirty ? 'Enregistrer' : 'Enregistré ✓'}</button>
          </div>
        </div>
        <div className="panel" key={cur}>
          {cur === 'articles'
            ? <Articles value={val} onChange={setVal} demo={demo} />
            : sec.fields.map(fd => <Field key={fd.k} fd={fd} value={val[fd.k]} onChange={v => setVal({ ...val, [fd.k]: v })} demo={demo} />)}
          {cur !== 'articles' && (
            <button type="button" className="link reset" onClick={() => confirm('Remettre les textes d’origine de cette section ? (il faudra ensuite enregistrer)') && setVal(DEFAULTS[cur])}>
              Remettre les textes d’origine
            </button>
          )}
        </div>
      </div>
      {toast && <div className={'toast' + (toast.err ? ' err' : '')} role="status">{toast.t}</div>}
    </div>
  );
}
