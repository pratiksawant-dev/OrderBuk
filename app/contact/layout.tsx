import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Book Demo | Restaurant POS Software',
  description: 'Book a free demo of India\'s best Restaurant POS Software. See how OrderBuk can transform your billing, table management, and KOT operations.',
  keywords: 'Book POS Demo, Restaurant POS Demo, Restaurant Management Software Contact',
  openGraph: {
    title: 'Book a Free Demo | OrderBuk',
    description: 'Schedule a live demo to see the best Restaurant POS Software in action.',
    type: 'website',
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>;
}
