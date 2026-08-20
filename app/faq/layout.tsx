import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ | Restaurant POS Software India | OrderBuk',
  description: 'Find answers to frequently asked questions about OrderBuk, the best Restaurant POS Software in India. Learn about GST billing, inventory, and cloud kitchen support.',
  keywords: 'Best Restaurant POS Software in India, GST Billing Software, Cloud Kitchen POS Software, Cafe Billing Software',
  openGraph: {
    title: 'OrderBuk FAQ | Restaurant POS Software',
    description: 'Find answers about OrderBuk\'s Restaurant POS features, pricing, and capabilities.',
    type: 'website',
  }
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>;
}
