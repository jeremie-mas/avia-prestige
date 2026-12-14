import { lazy, Suspense, useEffect, useRef } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { Cursor, Intro, ScrollUI } from './components/Ambient';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Article from './pages/Article';
import NotFound from './pages/NotFound';

const Admin = lazy(() => import('./admin/Admin'));

/** Remonte en haut à chaque page, ou défile jusqu'à la section demandée (#id). */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    const samePage = prev.current === pathname;
    prev.current = pathname;
    if (!hash) { if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant' });
  }, [pathname, hash, key]);
  return null;
}

function Layout() {
  return (
    <>
      <a className="skip" href="#main">Aller au contenu</a>
      <ScrollUI />
      <Cursor />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) {
    return <Suspense fallback={null}><Admin /></Suspense>;
  }
  return (
    <>
      <Intro />
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<Article />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
