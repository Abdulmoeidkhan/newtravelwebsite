import { ArrowRight } from 'lucide-react';

const destinations = [
  {
    id: 'baku',
    name: 'Baku, Azerbaijan',
    tagline: 'Modern architecture meets ancient charm',
    description: 'Explore the vibrant capital where European elegance blends with Asian heritage.',
    highlights: ['Flame Towers', 'Old City (Icherisheher)', 'Caspian Sea Boulevard']
  },
  {
    id: 'turkey',
    name: 'Turkey',
    tagline: 'Where East meets West',
    description: 'Discover Istanbul\'s grandeur, Cappadocia\'s wonders, and Antalya\'s coastline.',
    highlights: ['Hagia Sophia & Blue Mosque', 'Hot Air Balloons', 'Turkish Riviera']
  },
  {
    id: 'dubai',
    name: 'Dubai, UAE',
    tagline: 'Luxury, shopping, and desert adventures',
    description: 'Experience world-class attractions, pristine beaches, and unforgettable desert safaris.',
    highlights: ['Burj Khalifa', 'Dubai Mall & Gold Souk', 'Desert Safari']
  },
  {
    id: 'thailand',
    name: 'Thailand',
    tagline: 'Tropical paradise and rich culture',
    description: 'From Bangkok\'s temples to Phuket\'s beaches, discover Thailand\'s natural beauty.',
    highlights: ['Grand Palace Bangkok', 'Phi Phi Islands', 'Street Food & Markets']
  }
];

export default function InternationalToursSection() {
  return (
    <section id="international-tours" className="section page-shell">
      <div className="section-heading">
        <p className="eyebrow text-ocean-600">EXPLORE THE WORLD</p>
        <h2>International Tour Packages</h2>
        <p>
          Discover breathtaking destinations with carefully curated tours from Pakistan.
          Let us handle flights, visas, accommodation, and guided experiences.
        </p>
      </div>

      <div className="destinations-grid">
        {destinations.map((destination) => (
          <article key={destination.id} className="destination-card">
            <div className="destination-content">
              <h3>{destination.name}</h3>
              <p className="destination-tagline">{destination.tagline}</p>
              <p className="destination-description">{destination.description}</p>
              <ul className="destination-highlights">
                {destination.highlights.map((highlight) => (
                  <li key={highlight}>• {highlight}</li>
                ))}
              </ul>
            </div>
            <a href="#inquiry" className="text-link destination-cta">
              Plan Your Trip <ArrowRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
