import { ReactNode } from 'react';
import SEO from './SEO';
import MainLayout from '../../layouts/MainLayout';
import type { ServiceSelection } from '../../types';

interface PageShellProps {
  title: string;
  description: string;
  children: ReactNode;
  onInquiry?: (service?: ServiceSelection, message?: string) => void;
}

/**
 * Shared layout for standalone (non-home) pages.
 * Composes the public MainLayout + per-page SEO + a content container.
 * Content pages supply their hero/body/cta via `children`.
 */
export default function PageShell({ title, description, children, onInquiry }: PageShellProps) {
  return (
    <MainLayout onInquiry={onInquiry}>
      <SEO title={title} description={description} />
      <div className="page-content">{children}</div>
    </MainLayout>
  );
}
