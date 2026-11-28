import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, Menu, X } from 'lucide-react';
import Brand from './Brand';
import type { ServiceSelection } from '../types';

type NavItem = { label: string; anchor?: string; to?: string; tier?: string };
type NavGroup = { label: string; menu: string; items: NavItem[] };

const groups: NavGroup[] = [
  { label: 'About', menu: 'about-menu', items: [
    { label: 'Why Choose Rihla', anchor: 'about' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms' },
  ] },
  { label: 'Packages', menu: 'packages-menu', items: [
    { label: 'All Umrah Packages', anchor: 'packages', tier: '' },
    { label: 'Platinum 5 Star Umrah', anchor: 'packages', tier: 'Platinum 5 Star' },
    { label: 'Gold 5 Star Umrah', anchor: 'packages', tier: 'Gold 5 Star' },
    { label: 'Silver 4 Star Umrah', anchor: 'packages', tier: 'Silver 4 Star' },
    { label: 'Special Packages', anchor: 'special-packages' },
    { label: 'Hajj 2027', anchor: 'hajj' },
  ] },
  { label: 'Tours', menu: 'tours-menu', items: [
    { label: 'International Tours', anchor: 'international-tours' },
    { label: 'Domestic Tours', anchor: 'domestic-tours' },
  ] },
  { label: 'Services', menu: 'services-menu', items: [
    { label: 'All Services', anchor: 'services' },
    { label: 'Accommodation', anchor: 'services' },
    { label: 'Flights & Visa', anchor: 'visa-flights' },
    { label: 'Guided Ziyarahs', anchor: 'services' },
  ] },
  { label: 'Guides', menu: 'guides-menu', items: [
    { label: 'Umrah Guide', anchor: 'travel-guides' },
    { label: 'Hajj Guide', anchor: 'travel-guides' },
    { label: 'Ziyarat', anchor: 'travel-guides' },
  ] },
];
const homeItem: NavItem = { label: 'Home', anchor: 'home' };
const directItems: NavItem[] = [
  { label: 'Reviews', anchor: 'testimonials' },
  { label: 'FAQs', anchor: 'faq' },
  { label: 'Contact', anchor: 'inquiry' },
];

export default function Navbar({ onTier, onInquiry }: { onTier: (tier: string) => void; onInquiry: (service?: ServiceSelection) => void }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  // After router navigation (cross-page links or deep links), scroll to the target section.
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  const closeAll = () => { setOpenGroup(null); setMobileGroup(null); setOpen(false); };

  const renderItem = (item: NavItem, onClick?: () => void) => {
    const activate = () => { if (item.tier !== undefined) onTier(item.tier); onClick?.(); };
    // Standalone routes (e.g. /privacy-policy) always use a Router Link.
    if (item.to) return <Link key={item.label} to={item.to} onClick={activate}>{item.label}</Link>;
    // Homepage sections: in-page anchor at home, cross-page link to /#id elsewhere.
    const target = `/${item.anchor ? `#${item.anchor}` : ''}`;
    return isHome
      ? <a key={item.label} href={item.anchor ? `#${item.anchor}` : '#'} onClick={activate}>{item.label}</a>
      : <Link key={item.label} to={target} onClick={activate}>{item.label}</Link>;
  };

  return <header className="navbar"><div className="page-shell flex h-full items-center justify-between gap-5"><Brand/>
    <nav aria-label="Main navigation" className="desktop-nav">{renderItem(homeItem, () => setOpenGroup(null))}
      {groups.map(group => (
        <div key={group.label} className={openGroup === group.label ? 'nav-dropdown open' : 'nav-dropdown'} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenGroup(null); }} onKeyDown={event => { if (event.key === 'Escape') { setOpenGroup(null); event.currentTarget.querySelector('button')?.focus(); } }}>
          <button aria-expanded={openGroup === group.label} aria-controls={group.menu} onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}>{group.label} <ChevronDown size={15}/></button>
          {openGroup === group.label && <div id={group.menu} className="nav-dropdown-menu">{group.items.map(item => renderItem(item, () => setOpenGroup(null)))}</div>}
        </div>
      ))}
      {directItems.map(item => renderItem(item, () => setOpenGroup(null)))}
    </nav>
    <button className="button nav-quote" onClick={() => onInquiry()}>Request a Quote</button>
    <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><button className="mobile-menu icon-button" aria-label="Open navigation"><Menu/></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="dialog-overlay"/><Dialog.Content className="mobile-navigation"><Dialog.Title className="sr-only">Navigation</Dialog.Title><Dialog.Description className="sr-only">Explore Rihla packages and plan your journey.</Dialog.Description><div className="flex items-center justify-between"><Brand/><Dialog.Close className="icon-button" aria-label="Close navigation"><X/></Dialog.Close></div><nav aria-label="Mobile navigation">{renderItem(homeItem, closeAll)}
      {groups.map(group => (
        <div key={group.label} className={mobileGroup === group.label ? 'mobile-nav-group open' : 'mobile-nav-group'}>
          <button aria-expanded={mobileGroup === group.label} onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)} className="mobile-group-toggle">{group.label} <ChevronDown size={16}/></button>
          {mobileGroup === group.label && <div className="mobile-group-menu">{group.items.map(item => renderItem(item, closeAll))}</div>}
        </div>
      ))}
      {directItems.map(item => renderItem(item, closeAll))}
    </nav><button className="button button-primary" onClick={() => { closeAll(); onInquiry(); }}>Request a Quote</button></Dialog.Content></Dialog.Portal></Dialog.Root>
  </div></header>;
}
