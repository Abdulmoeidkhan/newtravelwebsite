import { ReactNode } from 'react';
import TopHeader from '../components/TopHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StickyFloatingCTAs from '../components/StickyFloatingCTAs';
import type { ServiceSelection } from '../types';

interface MainLayoutProps {
  children: ReactNode;
  onInquiry?: (service?: ServiceSelection, message?: string) => void;
}

export default function MainLayout({ children, onInquiry }: MainLayoutProps) {
  const handleInquiry = (service?: ServiceSelection, message?: string) => {
    if (onInquiry) {
      onInquiry(service, message);
    } else {
      // Default behavior: scroll to inquiry section or navigate to contact
      window.location.href = '/#inquiry';
    }
  };

  return (
    <div className="public-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <TopHeader />
      <Navbar onTier={() => {}} onInquiry={handleInquiry} />
      <main id="main">{children}</main>
      <Footer />
      <StickyFloatingCTAs onInquiry={handleInquiry} />
    </div>
  );
}
