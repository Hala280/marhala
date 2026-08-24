import { useEffect, useMemo, useState } from 'react';
import Cursor from './components/Cursor';
import HeroCanvas from './components/HeroCanvas';
import Hero from './components/Hero';
import Work from './components/Work';
import Manifesto from './components/Manifesto';
import Services from './components/Services';
import Studio from './components/Studio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Detail from './components/Detail';
import { work, site } from './content';

function findBySlug(slug: string) {
  return work.items.find((item) => item.slug === slug) ?? null;
}

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';

    // intercept in-page anchors so they scroll rather than jump
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    document.addEventListener('click', onClick);

    const onPopState = () => {
      setPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  useEffect(() => {
    document.title = site.siteTitle;
    document.documentElement.lang = site.language;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = site.siteDescription;
  }, []);

  const detailItem = useMemo(() => {
    const match = path.match(/^\/work\/([^/]+)$/);
    return match ? findBySlug(match[1]) : null;
  }, [path]);

  const openDetail = (slug: string) => {
    const next = `/work/${slug}`;
    window.history.pushState({}, '', next);
    setPath(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goBack = () => {
    window.history.pushState({}, '', '/');
    setPath('/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (path.startsWith('/work/') && detailItem) {
    return (
      <>
        <Cursor />
        <Detail item={detailItem} onBack={goBack} />
        <WhatsAppButton />
      </>
    );
  }

  return (
    <>
      <Cursor />
      <div className="hero-shell" style={{ position: 'relative', height: '100vh' }}>
        <HeroCanvas />
        <Hero />
      </div>
      <Work onSelect={openDetail} />
      <Manifesto />
      <Services />
      <Studio />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
