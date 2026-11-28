import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Compass, Hotel, Plane, Users } from 'lucide-react';
import SEO from '../components/common/SEO';
import HeroSection from '../components/HeroSection';
import IntroductionSection from '../components/IntroductionSection';
import PackageCardGrid from '../components/PackageCardGrid';
import ServicesGrid from '../components/ServicesGrid';
import { HajjSection, SpecialPackages, WhyRihla } from '../components/JourneySections';
import InternationalToursSection from '../components/InternationalToursSection';
import DomesticToursSection from '../components/DomesticToursSection';
import VisaFlightsSection from '../components/VisaFlightsSection';
import TravelGuidesSection from '../components/TravelGuidesSection';
import WeWidgetReviews from '../components/WeWidgetReviews';
import YouTubeShorts from '../components/YouTubeShorts';
import FAQSection from '../components/FAQSection';
import FinalCTASection from '../components/FinalCTASection';
import InquiryFormSection, { type InquiryPreset } from '../components/InquiryFormSection';
import MainLayout from '../layouts/MainLayout';
import { useCatalog } from '../hooks/useCatalog';
import { useSiteSettings } from '../hooks/useSiteSettings';
import type { Package, PackageFilters, ServiceSelection } from '../types';

export default function HomePage() {
  const catalog = useCatalog();
  const settings = useSiteSettings();
  const [filters, setFilters] = useState<PackageFilters>({ month: '', tier: '', type: '' });
  const [preset, setPreset] = useState<InquiryPreset>({ service: 'Custom Umrah', key: 0 });

  const inquire = (service: ServiceSelection = 'Custom Umrah', message?: string) => {
    setPreset({
      service,
      message: message ?? (service === 'Hajj 2027' ? 'I would like information about Hajj 2027. Please contact me about available options and next steps.' : ''),
      key: Date.now()
    });
    document.getElementById('inquiry')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  };

  const selectPackage = (item: Package) =>
    inquire(
      item.type === 'Group' ? 'Group Umrah' : 'Custom Umrah',
      `I'm interested in ${item.name} (${item.nights} nights, ${item.tier}). Please share availability and a personalized quote.`
    );

  return (
    <MotionConfig reducedMotion="user">
      <MainLayout onInquiry={inquire}>
        <SEO
          title="Premium Umrah, Hajj & Travel Packages from Karachi"
          description="Rihla Travel and Tours offers premium Umrah and Hajj packages, international tours to Dubai, Turkey, Baku, Thailand, and domestic Pakistan tours. Expert guidance, trusted arrangements, personalized service from Karachi."
          keywords="Umrah packages Karachi, Hajj packages Pakistan, international tours Dubai Turkey Baku Thailand, domestic tours Pakistan, visa services, flight bookings, travel agency Karachi"
        />

        <HeroSection />

        <div className="journey-strip">
          <div className="page-shell">
            {[
              { icon: Hotel, title: 'Makkah & Madinah stays' },
              { icon: Plane, title: 'Flights & visa guidance' },
              { icon: Users, title: 'Family & group journeys' },
              { icon: Compass, title: 'Personal itinerary planning' }
            ].map(({ icon: Icon, title }) => (
              <a href="#services" key={title}>
                <Icon size={30} />
                <span>{title}</span>
              </a>
            ))}
          </div>
        </div>

        <IntroductionSection />

        <PackageCardGrid
          items={catalog.items}
          loading={catalog.loading}
          error={catalog.error}
          filters={filters}
          onFilters={setFilters}
          onSelect={selectPackage}
        />

        <HajjSection onInquiry={inquire} />

        <ServicesGrid />

        <SpecialPackages
          items={catalog.items}
          onSelect={selectPackage}
          onInquiry={inquire}
        />

        <InternationalToursSection />

        <DomesticToursSection />

        <VisaFlightsSection />

        <WhyRihla />

        <div className="testimonials-band">
          <WeWidgetReviews />
          {(settings.shorts.length > 0 || settings.youtubeChannelUrl) && (
            <YouTubeShorts settings={settings} />
          )}
        </div>

        <TravelGuidesSection />

        <FAQSection />

        <FinalCTASection />

        <InquiryFormSection preset={preset} />
      </MainLayout>
    </MotionConfig>
  );
}
