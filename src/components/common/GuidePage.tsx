import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import PageShell from './PageShell';
import PageHero from './PageHero';
import PageCTA from './PageCTA';
import { GuideDua, GuideStep, GuidePageContent } from '../../data/guides';

/** Renders a single dua block: RTL Arabic, transliteration and translation as
 *  separate labeled lines. When source material is missing (no transliteration
 *  or translation), the optional flagNote is shown as a note — nothing is
 *  invented. */
function DuaBlock({ dua }: { dua: GuideDua }) {
  return (
    <div className="guide-dua">
      <span className="guide-dua-label">{dua.label}</span>
      {dua.arabic && (
        <p className="guide-dua-arabic" lang="ar" dir="rtl">
          {dua.arabic}
        </p>
      )}
      {(!dua.transliteration && !dua.translation) && dua.flagNote && (
        <p className="guide-flag-note" role="note">
          {dua.flagNote}
        </p>
      )}
      {(dua.transliteration || dua.translation) && (
        <div className="guide-dua-row">
          {dua.transliteration && (
            <>
              <span className="label">Transliteration</span>
              <span className="translit">{dua.transliteration}</span>
            </>
          )}
          {dua.translation && (
            <>
              <span className="label">Translation</span>
              <span className="translation">{dua.translation}</span>
            </>
          )}
        </div>
      )}
      {((dua.transliteration || dua.translation) && dua.flagNote) && (
        <p className="guide-flag-note" role="note">
          {dua.flagNote}
        </p>
      )}
    </div>
  );
}

function StepCard({ index, step }: { index: number; step: GuideStep }) {
  return (
    <article className="guide-step" id={step.id}>
      <div className="guide-step-head">
        <span className="guide-step-num" aria-hidden="true">
          {index}
        </span>
        <h3>{step.title}</h3>
      </div>
      {step.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {step.duas.map((dua) => (
        <DuaBlock key={dua.label} dua={dua} />
      ))}
      {step.reference && (
        <p>
          <a
            className="text-link"
            href={step.reference.url}
            target="_blank"
            rel="noreferrer"
          >
            {step.reference.label}
          </a>
        </p>
      )}
    </article>
  );
}

/** Adds BreadcrumbList JSON-LD for the guide pages (the shared SEO component
 *  does not support structured data). */
function useBreadcrumbJsonLd(name: string) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rihlatravelandtours.com/' },
        { '@type': 'ListItem', position: 2, name, item: `https://rihlatravelandtours.com/${name.toLowerCase().replace(/\s+/g, '-')}` },
      ],
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [name]);
}

export default function GuidePage({ guide }: { guide: GuidePageContent }) {
  useBreadcrumbJsonLd(guide.seoTitle);

  return (
    <PageShell title={guide.seoTitle} description={guide.seoDescription}>
      <PageHero
        eyebrow={guide.hero.eyebrow}
        title={guide.hero.title}
        subtitle={guide.hero.subtitle}
        image={guide.hero.image}
        imageAlt={guide.hero.imageAlt}
      />
      <div className="page-content">
        <div className="guide-main">
          <nav className="guide-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="separator" aria-hidden="true">/</span>
            <Link to="/#travel-guides">Travel Guides</Link>
            <span className="separator" aria-hidden="true">/</span>
            <span className="current">{guide.seoTitle}</span>
          </nav>

          {guide.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <nav className="guide-toc" aria-label="Table of contents">
            <h2>In This Guide</h2>
            <div className="guide-toc-grid">
              {guide.steps.map((step, index) => (
                <a key={step.id} href={`#${step.id}`}>
                  <span className="toc-num">{index + 1}</span>
                  {step.title}
                </a>
              ))}
              {guide.tocExtra.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  <span className="toc-num toc-num-plain">•</span>
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <section className="guide-section" id="guide-steps">
            <h2>{guide.stepsHeading}</h2>
            <p>{guide.stepsLede}</p>
            <div className="guide-steps">
              {guide.steps.map((step, index) => (
                <StepCard key={step.id} index={index + 1} step={step} />
              ))}
            </div>
          </section>

          <section className="guide-section" id="guide-refs">
            <h2>{guide.referencesHeading}</h2>
            <div className="guide-refs">
              {guide.references.map((reference) => (
                <a key={reference.url} href={reference.url} target="_blank" rel="noreferrer">
                  {reference.label}
                  {reference.note && <small>({reference.note})</small>}
                </a>
              ))}
            </div>
            <p className="guide-refs-note">{guide.referencesNote}</p>
          </section>

          <section className="guide-section" id="guide-faq">
            <h2>{guide.faqHeading}</h2>
            <p className="guide-faq-note" role="note">
              {guide.faqNote}
            </p>
            <div className="guide-faq-list">
              {guide.faqs.map((faq) => (
                <details key={faq.question} className="guide-faq-item">
                  <summary>
                    {faq.question}
                    <ChevronDown size={18} />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="guide-section" id="guide-related">
            <h2>{guide.relatedHeading}</h2>
            <div className="guide-related-grid">
              {guide.related.map((item) => (
                <Link key={item.to} to={item.to} className="guide-related-card">
                  <span className="eyebrow">{item.eyebrow}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Link>
              ))}
            </div>
          </section>

          <div className="guide-resource-line">
            <p>{guide.packagesLine}</p>
            <Link to={guide.resourceLink.to} className="button button-primary">
              {guide.resourceLink.label}
            </Link>
          </div>
        </div>

        <PageCTA
          title={guide.cta.title}
          text={guide.cta.text}
          onInquiry={() => {
            window.location.href = '/#inquiry';
          }}
        />
      </div>
    </PageShell>
  );
}