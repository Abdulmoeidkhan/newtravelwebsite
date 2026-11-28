import { ArrowRight, BookOpen } from 'lucide-react';

const guides = [
  {
    id: 'umrah-guide',
    title: 'Complete Umrah Guide',
    description: 'Step-by-step guidance for performing Umrah, from preparation to rituals.',
    topics: ['Pre-departure checklist', 'Umrah rituals explained', 'Common questions answered']
  },
  {
    id: 'hajj-guide',
    title: 'Hajj Preparation Guide',
    description: 'Essential information for planning and performing Hajj with confidence.',
    topics: ['Hajj requirements', 'Health preparations', 'What to pack']
  },
  {
    id: 'ziyarat-guide',
    title: 'Ziyarat Guide',
    description: 'Discover significant historical and religious sites in Makkah and Madinah.',
    topics: ['Makkah landmarks', 'Madinah sites', 'Historical context']
  }
];

export default function TravelGuidesSection() {
  return (
    <section id="travel-guides" className="section page-shell travel-guides-section">
      <div className="section-heading">
        <p className="eyebrow text-ocean-600">PREPARE FOR YOUR JOURNEY</p>
        <h2>Travel Guides & Resources</h2>
        <p>
          Access comprehensive guides to help you prepare spiritually and practically
          for your pilgrimage or international travel.
        </p>
      </div>

      <div className="guides-grid">
        {guides.map((guide) => (
          <article key={guide.id} className="guide-card">
            <BookOpen size={36} className="guide-icon" />
            <h3>{guide.title}</h3>
            <p>{guide.description}</p>
            <ul className="guide-topics">
              {guide.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <a href="#inquiry" className="text-link">
              Read Guide <ArrowRight size={16} />
            </a>
          </article>
        ))}
      </div>

      <div className="guides-cta">
        <p>Have questions about your journey?</p>
        <a href="#faq" className="button button-secondary">
          View Frequently Asked Questions
        </a>
      </div>
    </section>
  );
}
