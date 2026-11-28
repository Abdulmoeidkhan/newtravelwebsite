import { ArrowRight, Mountain, Palmtree, Waves } from 'lucide-react';

const domesticDestinations = [
  {
    icon: Mountain,
    name: 'Northern Pakistan',
    regions: ['Hunza Valley', 'Skardu', 'Naran Kaghan'],
    season: 'Best: April - October'
  },
  {
    icon: Waves,
    name: 'Coastal Escapes',
    regions: ['Karachi Beaches', 'Gwadar', 'Kund Malir'],
    season: 'Best: November - March'
  },
  {
    icon: Palmtree,
    name: 'Cultural Tours',
    regions: ['Lahore Heritage', 'Multan Shrines', 'Mohenjo-daro'],
    season: 'Year-round'
  }
];

export default function DomesticToursSection() {
  return (
    <section id="domestic-tours" className="section page-shell domestic-tours-section">
      <div className="section-heading">
        <p className="eyebrow text-ocean-600">DISCOVER PAKISTAN</p>
        <h2>Domestic Tour Packages</h2>
        <p>
          Explore Pakistan's natural beauty and rich heritage with guided tours across the country.
        </p>
      </div>

      <div className="domestic-grid">
        {domesticDestinations.map((destination) => (
          <article key={destination.name} className="domestic-card">
            <destination.icon size={40} className="domestic-icon" />
            <h3>{destination.name}</h3>
            <ul className="domestic-regions">
              {destination.regions.map((region) => (
                <li key={region}>{region}</li>
              ))}
            </ul>
            <p className="domestic-season">{destination.season}</p>
          </article>
        ))}
      </div>

      <div className="domestic-cta">
        <p>Ready to explore Pakistan's hidden gems?</p>
        <a href="#inquiry" className="button button-primary">
          Request Custom Itinerary <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
