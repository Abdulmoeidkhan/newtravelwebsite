import { ArrowRight, MessageCircle } from 'lucide-react';
import { images, whatsappUrl } from '../data/site';

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <img
        className="hero-image"
        src={images.hero}
        alt="Makkah and the Grand Mosque at sunrise"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="page-shell hero-content">
        <div className="hero-copy">
          <h1>Your Journey to the Holy Cities<br />Begins in Karachi</h1>
          <p>
            Premium Umrah, Hajj and international travel packages crafted with care.
            Expert guidance, trusted arrangements, and meaningful experiences since day one.
          </p>
          <div className="hero-cta-group">
            <a className="button button-primary hero-button" href="#packages">
              Explore Packages <ArrowRight size={18} />
            </a>
            <a
              className="button button-secondary hero-button"
              href={whatsappUrl('Assalamu Alaikum! I would like to inquire about your travel packages.')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
