import { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  image?: string;
  imageAlt?: string;
}

/**
 * Consistent hero banner for standalone pages. Uses the site's black background
 * with gold accent, matching the hero/inquiry band styling. Optionally renders a
 * media panel on the right (guide pages).
 */
export default function PageHero({ eyebrow, title, subtitle, image, imageAlt }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-shell page-hero-content">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {image && (
          <div className="page-hero-media">
            <img src={image} alt={imageAlt ?? ''} />
          </div>
        )}
      </div>
    </section>
  );
}
