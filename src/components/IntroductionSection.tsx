import { Award, Heart, MapPin, Users } from 'lucide-react';

export default function IntroductionSection() {
  return (
    <section className="section page-shell introduction-section">
      <div className="intro-content">
        <p className="eyebrow text-ocean-600">RIHLA TRAVEL AND TOURS</p>
        <h2>Your Karachi-Based Travel Partner</h2>
        <p className="intro-lead">
          From sacred pilgrimages to international adventures, we craft meaningful travel experiences
          with personalized service, transparent pricing, and genuine care for every journey.
        </p>
      </div>

      <div className="intro-features">
        {[
          {
            icon: MapPin,
            title: 'Based in Karachi',
            text: 'Local office at Gulshan e Shamim with a team you can meet, call, or visit.'
          },
          {
            icon: Heart,
            title: 'Personalized Service',
            text: 'Every itinerary is tailored to your family\'s needs, preferences, and budget.'
          },
          {
            icon: Users,
            title: 'Expert Guidance',
            text: 'From visa assistance to accommodation selection, we guide you at every step.'
          },
          {
            icon: Award,
            title: 'Trusted Arrangements',
            text: 'Clear pricing, confirmed hotels, and transparent terms before you book.'
          }
        ].map((feature) => (
          <article key={feature.title} className="intro-feature-card">
            <feature.icon size={32} className="intro-feature-icon" />
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
