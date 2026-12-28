import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  aboutData,
  company,
  facadeLayers,
  galleryItems,
  heroData,
  homeOverview,
  insulationData,
  modularHighlights,
  steelBuildingsData,
} from './content';
import './style.css';

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'o-nas' || hash === 'about') return 'about';
  if (hash === 'kontakt' || hash === 'contact') return 'contact';
  if (hash === 'ocelove-budovy' || hash === 'steel') return 'steel';
  if (hash === 'izolace' || hash === 'hydroizolace' || hash === 'insulation') return 'insulation';
  return 'home';
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Header({ page, onGoGallery }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isDown = window.scrollY > 80;
      setScrolled(isDown);
      if (isDown) setMenuOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBrandClick = (e) => {
    setMenuOpen(false);
    if (scrolled || window.scrollY > 20) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <a
            className={scrolled ? 'brand brand-following' : 'brand'}
            href="#/"
            onClick={handleBrandClick}
            aria-label={scrolled ? 'Zpět nahoru' : 'Robotic s.r.o., domů'}
            title={scrolled ? 'Zpět nahoru' : 'Robotic s.r.o.'}
          >
            <span className="brand-mark">R</span>
            <span>
              robotic<span className="brand-dot">.</span>s.r.o.
            </span>
            {scrolled && (
              <span className="brand-up" aria-hidden="true">
                ↑
              </span>
            )}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Zavřít menu' : 'Otevřít menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>

          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Hlavní navigace">
            <div className="nav-group">
              <a
                className={page === 'home' ? 'nav-link is-active' : 'nav-link'}
                href="#/"
                onClick={() => setMenuOpen(false)}
              >
                Domů
              </a>
              <a
                className={page === 'about' ? 'nav-link is-active' : 'nav-link'}
                href="#/o-nas"
                onClick={() => setMenuOpen(false)}
              >
                O nás
              </a>
            </div>

            <div className="nav-group">
              <a
                className="nav-link"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  onGoGallery();
                }}
              >
                Galerie
              </a>
              <a
                className={page === 'contact' ? 'nav-link is-active' : 'nav-link'}
                href="#/kontakt"
                onClick={() => setMenuOpen(false)}
              >
                Kontakt
              </a>
            </div>
          </nav>
        </div>
      </header>

      <div className="sub-nav-bar" role="navigation" aria-label="Specializace">
        <div className="sub-nav-inner">
          <a
            className={page === 'steel' ? 'sub-nav-link is-active' : 'sub-nav-link'}
            href="#/ocelove-budovy"
            onClick={() => setMenuOpen(false)}
          >
            <span className="sub-nav-dot" aria-hidden="true" />
            Ocelové budovy
          </a>
          <a
            className={page === 'insulation' ? 'sub-nav-link is-active' : 'sub-nav-link'}
            href="#/izolace"
            onClick={() => setMenuOpen(false)}
          >
            <span className="sub-nav-dot" aria-hidden="true" />
            Izolace &amp; Hydroizolace
          </a>
        </div>
      </div>
    </>
  );
}

function HomePage() {
  const [activeCategory, setActiveCategory] = useState('Vše');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const categories = ['Vše', ...Array.from(new Set(galleryItems.map((item) => item.category)))];
  const filteredGallery =
    activeCategory === 'Vše'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-bg" src={heroData.image} alt={heroData.imageAlt} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-grid">
            <div>
              <div className="eyebrow">{heroData.eyebrow}</div>
              <h1 id="hero-title">{heroData.title}</h1>
              <p className="hero-subtitle">{heroData.subtitle}</p>
              <div className="hero-actions">
                <a className="btn-primary" href="#/o-nas">
                  Poznejte náš příběh <ArrowIcon />
                </a>
                <a className="btn-outline-light" href="#/kontakt">
                  Kontaktujte nás
                </a>
              </div>
            </div>

            <div className="hero-stats">
              {heroData.stats.map((stat) => (
                <div className="hero-stat-card" key={stat.label}>
                  <div className="hero-stat-value">{stat.value}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-copy">
              <div className="eyebrow">{homeOverview.eyebrow}</div>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)' }}>{homeOverview.title}</h2>
              <p style={{ color: 'var(--ink)', fontWeight: 500 }}>{homeOverview.lead}</p>
              {homeOverview.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </div>

            <article className="steel-feature">
              <div className="steel-feature-media">
                <img
                  src={homeOverview.steelHighlight.image}
                  alt={homeOverview.steelHighlight.imageAlt}
                />
                <span className="steel-badge">{homeOverview.steelHighlight.badge}</span>
              </div>
              <div className="steel-feature-body">
                <h3>{homeOverview.steelHighlight.title}</h3>
                <p>{homeOverview.steelHighlight.text}</p>
                <ul className="steel-points">
                  {homeOverview.steelHighlight.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          <div className="areas-grid">
            {homeOverview.areas.map((area) => (
              <article className="area-card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Modulární bydlení na klíč</div>
              <h2>Moderní technologie bez kompromisů na kvalitě</h2>
            </div>
            <p className="section-lead">
              Využíváme prefabrikované moduly a certifikované materiály od předních evropských výrobců.
            </p>
          </div>

          <div className="pillars-grid">
            {modularHighlights.map((item) => (
              <article className="pillar-card" key={item.id}>
                <span className="pillar-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="galerie">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Galerie</div>
              <h2>Vybrané fotografie z našich realizací</h2>
            </div>
            <p className="section-lead">
              Ukázky výroby ocelových konstrukcí, moderních fasádních obkladů, hydroizolací a technických instalací.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filtr galerie">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={activeCategory === cat ? 'filter-btn is-active' : 'filter-btn'}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredGallery.map((item) => (
              <button
                key={item.image}
                type="button"
                className="gallery-card"
                onClick={() => setSelectedPhoto(item)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-caption">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <div className="eyebrow">Spolupráce na míru</div>
              <h2>Plánujete modulární dům nebo ocelovou konstrukci?</h2>
              <p>
                Pro více informací o našich možnostech navštivte sekci O nás nebo nás kontaktujte telefonicky či e-mailem.
              </p>
            </div>
            <div className="cta-band-actions">
              <a className="btn-primary" href="#/kontakt">
                Kontaktní údaje <ArrowIcon />
              </a>
              <a className="btn-outline-light" href={company.phoneHref}>
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} />
            <div className="lightbox-bar">
              <div>
                <strong>{selectedPhoto.title}</strong>
                <div style={{ fontSize: '0.84rem', opacity: 0.72 }}>{selectedPhoto.category}</div>
              </div>
              <button type="button" className="lightbox-close" onClick={() => setSelectedPhoto(null)}>
                Zavřít
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src={aboutData.heroImage} alt="Robotic s.r.o. realizace" />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="eyebrow">{aboutData.eyebrow}</div>
          <h1>{aboutData.title}</h1>
          <p className="page-hero-lead">
            Česká firma specializující se na návrh a výstavbu modulárních domů na klíč i zakázkovou výrobu ocelových konstrukcí.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <div className="story-copy">
              <div className="eyebrow">O společnosti Robotic s.r.o.</div>
              <h2>Dostupné bydlení bez let čekání</h2>
              {aboutData.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
              <div className="story-callout">{aboutData.assemblyNote}</div>
            </div>

            <div className="story-media">
              <img src={aboutData.storyImage} alt="Moderní modulární a fasádní řešení Robotic s.r.o." />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Klíčové pilíře</div>
              <h2>Na čem stavíme každý projekt</h2>
            </div>
            <p className="section-lead">
              Spojujeme moderní prefabrikaci, certifikované materiály a podporu při vyřízení státních dotací.
            </p>
          </div>

          <div className="pillars-grid">
            {modularHighlights.map((item) => (
              <article className="pillar-card" key={item.id}>
                <span className="pillar-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{aboutData.whyEyebrow}</div>
              <h2>Od prvního návrhu až po předání klíčů</h2>
            </div>
            <p className="section-lead">{aboutData.whyLead}</p>
          </div>

          <div className="why-grid">
            {aboutData.whyCards.map((card) => (
              <article className="why-card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="layers-grid">
            <div>
              <div className="eyebrow">Technický standard</div>
              <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Skladba kvalitní fasády a obvodového pláště
              </h2>
              <p className="section-lead" style={{ marginTop: 14 }}>
                Ať už se jedná o ACP nebo kovovou fasádu, každá kvalitní konstrukce vyžaduje přesnou skladbu vrstev pro tepelnou i akustickou pohodu.
              </p>
              <ol className="layers-list">
                {facadeLayers.map((layer, index) => (
                  <li key={layer}>
                    <span className="layer-idx">{index + 1}</span>
                    <span>{layer}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="layers-media">
              <img src={aboutData.facadeImage} alt="Technická skladba provětrávané fasády" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SteelBuildingsPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src={steelBuildingsData.heroImage} alt="Ocelové budovy Robotic s.r.o." />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="eyebrow">{steelBuildingsData.eyebrow}</div>
          <h1>{steelBuildingsData.title}</h1>
          <p className="page-hero-lead">{steelBuildingsData.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-copy">
              <div className="eyebrow">Ocelové domy &amp; konstrukce</div>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)' }}>
                Pevnost oceli a rychlost modulární výstavby
              </h2>
              {steelBuildingsData.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
              <div className="story-callout">Na pozemku sestaveny během 1 až 3 dnů.</div>
            </div>

            <article className="steel-feature">
              <div className="steel-feature-media">
                <img
                  src={homeOverview.steelHighlight.image}
                  alt={homeOverview.steelHighlight.imageAlt}
                />
                <span className="steel-badge">{homeOverview.steelHighlight.badge}</span>
              </div>
              <div className="steel-feature-body">
                <h3>{homeOverview.steelHighlight.title}</h3>
                <p>{homeOverview.steelHighlight.text}</p>
                <ul className="steel-points">
                  {homeOverview.steelHighlight.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          <div className="areas-grid">
            {steelBuildingsData.highlights.map((item) => (
              <article className="area-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Ukázky ocelových staveb</div>
              <h2>Fotogalerie ocelových budov a konstrukcí</h2>
            </div>
            <p className="section-lead">
              Od přesného ocelového skeletu na základové desce až po kompletní rodinný dům na klíč.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <button
                key={item.image}
                type="button"
                className="gallery-card"
                onClick={() => setSelectedPhoto(item)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-caption">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} />
            <div className="lightbox-bar">
              <div>
                <strong>{selectedPhoto.title}</strong>
                <div style={{ fontSize: '0.84rem', opacity: 0.72 }}>{selectedPhoto.category}</div>
              </div>
              <button type="button" className="lightbox-close" onClick={() => setSelectedPhoto(null)}>
                Zavřít
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function InsulationPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src={insulationData.heroImage} alt="Hydroizolace a zateplení staveb" />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="eyebrow">{insulationData.eyebrow}</div>
          <h1>{insulationData.title}</h1>
          <p className="page-hero-lead">{insulationData.mainText}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Více než 15 let zkušeností</div>
              <h2>Spolehlivá ochrana stavby proti vlhkosti i úniku tepla</h2>
            </div>
            <p className="section-lead">{insulationData.mainText}</p>
          </div>

          <div className="methods-grid">
            {insulationData.methods.map((method) => (
              <article className="method-card" key={method.title}>
                <h3>{method.title}</h3>
                <p>{method.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Ukázky izolací</div>
              <h2>Technologie a realizace zateplení</h2>
            </div>
            <p className="section-lead">
              Od detailní skladby fasádních izolačních systémů a natírání gumoasfaltu až po stříkanou izolaci střech.
            </p>
          </div>

          <div className="insulation-grid">
            {insulationData.gallery.map((item) => (
              <button
                key={item.image}
                type="button"
                className="insulation-card"
                onClick={() => setSelectedPhoto(item)}
              >
                <div className="insulation-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="insulation-card-body">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <div className="eyebrow">Konzultace &amp; Prohlídka</div>
              <h2>Potřebujete hydroizolaci nebo zateplení objektu?</h2>
              <p>
                Kontaktujte nás pro předchozí prohlídku, návrh postupu prací a nezávaznou cenovou nabídku.
              </p>
            </div>
            <div className="cta-band-actions">
              <a className="btn-primary" href="#/kontakt">
                Kontaktní údaje <ArrowIcon />
              </a>
              <a className="btn-outline-light" href={company.phoneHref}>
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} />
            <div className="lightbox-bar">
              <div>
                <strong>{selectedPhoto.title}</strong>
                <div style={{ fontSize: '0.84rem', opacity: 0.72 }}>{selectedPhoto.category}</div>
              </div>
              <button type="button" className="lightbox-close" onClick={() => setSelectedPhoto(null)}>
                Zavřít
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <img
          className="page-hero-bg"
          src="https://ocelis.cz/assets/images/frame-model.webp"
          alt="Robotic s.r.o. – ocelové konstrukce a modulární domy"
        />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="eyebrow">Kontakt</div>
          <h1>Kontaktní údaje</h1>
          <p className="page-hero-lead">
            Jsme vám k dispozici telefonicky i e-mailem. Navštivte nás v naší kanceláři v Praze 6 nebo v naší dílně v Praze 9.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid-cards">
            <article className="contact-card contact-card-featured">
              <span className="contact-label">Společnost</span>
              <div className="contact-value">{company.name}</div>
              <div className="contact-meta">IČ: {company.ic}</div>
              <div className="contact-meta">
                Dodáváme na základě vystavené faktury s možností odpočtu DPH pro firmy.
              </div>
            </article>

            <article className="contact-card">
              <span className="contact-label">Telefon &amp; E-mail</span>
              <a className="contact-value" href={company.phoneHref}>
                {company.phone}
              </a>
              <a className="contact-meta" href={company.emailHref} style={{ fontWeight: 600, color: 'var(--accent)' }}>
                {company.email}
              </a>
              <div className="contact-actions">
                <a className="btn-primary" href={company.phoneHref}>
                  Zavolat
                </a>
                <a className="btn-secondary" href={company.emailHref}>
                  Napsat e-mail
                </a>
              </div>
            </article>

            <article className="contact-card">
              <span className="contact-label">{company.office.label}</span>
              <div className="contact-value">{company.office.address}</div>
              <div className="contact-meta">Konzultace, návrhy projektů a obchodní jednání.</div>
              <a className="map-link" href={company.office.mapUrl} target="_blank" rel="noreferrer">
                Otevřít v Google Maps <ArrowIcon />
              </a>
            </article>

            <article className="contact-card">
              <span className="contact-label">{company.workshop.label}</span>
              <div className="contact-value">{company.workshop.address}</div>
              <div className="contact-meta">Výroba ocelových konstrukcí a technické zázemí.</div>
              <a className="map-link" href={company.workshop.mapUrl} target="_blank" rel="noreferrer">
                Otevřít v Google Maps <ArrowIcon />
              </a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="footer-brand" href="#/">
              <span className="brand-mark">R</span>
              <span>
                robotic<span className="brand-dot">.</span>s.r.o.
              </span>
            </a>
            <p className="footer-brand-desc">
              Modulární domy na klíč, výroba ocelových konstrukcí, fasádní obklady, hydroizolace a správa nemovitostí. Řešení na míru.
            </p>
          </div>

          <div>
            <div className="footer-title">Navigace</div>
            <ul className="footer-links">
              <li><a href="#/">Domů</a></li>
              <li><a href="#/ocelove-budovy">Ocelové budovy</a></li>
              <li><a href="#/izolace">Izolace &amp; Hydroizolace</a></li>
              <li><a href="#/o-nas">O nás</a></li>
              <li><a href="#/kontakt">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-title">Adresy</div>
            <ul className="footer-links">
              <li>
                <strong>{company.office.label}:</strong> {company.office.address}
              </li>
              <li>
                <strong>Dílna:</strong> {company.workshop.address}
              </li>
              <li>IČ: {company.ic}</li>
            </ul>
          </div>

          <div>
            <div className="footer-title">Kontakt</div>
            <ul className="footer-links">
              <li><a href={company.phoneHref}>{company.phone}</a></li>
              <li><a href={company.emailHref}>{company.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {company.name} — Všechna práva vyhrazena.</span>
          <span>Praha · Česká republika</span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [page, setPage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [page]);

  const handleGoGallery = () => {
    if (page !== 'home') {
      window.location.hash = '#/';
      setTimeout(() => {
        document.getElementById('galerie')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById('galerie')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header page={page} onGoGallery={handleGoGallery} />
      <main>
        {page === 'home' && <HomePage />}
        {page === 'steel' && <SteelBuildingsPage />}
        {page === 'insulation' && <InsulationPage />}
        {page === 'about' && <AboutPage />}
        {page === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
