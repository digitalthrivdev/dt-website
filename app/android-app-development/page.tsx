import type { Metadata } from 'next';
import { AndroidAppLanding } from '@/components/android-app-landing';
import { JsonLd } from '@/components/site-shell';
import { APP_CONFIG } from '@/lib/constants';

const path = '/android-app-development';

export const metadata: Metadata = {
  title: { absolute: 'Android App Development from ₹15,000 | Free Consultation | Digital Thriv' },
  description:
    'Build service, ecommerce, quick commerce, transport, salon, community and marketplace Android apps. ISO & GST company. No advance payment. Free consultation.',
  alternates: { canonical: path },
  openGraph: {
    title: 'Android App Development from ₹15,000 | Digital Thriv',
    description:
      'Starter Android apps for Indian businesses — service, ecommerce, food, transport, community and more. Free consultation, no advance payment.',
    url: path,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Android App Development from ₹15,000 | Digital Thriv',
    description: 'Get a free consultation for your Android app idea. Starter packages from ₹15,000.',
  },
  robots: { index: true, follow: true },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is included in the ₹15,000 / ₹20,000 starting package?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Starter Android app packages based on a defined scope. Single-vendor ecommerce starts at ₹15,000. Most other app types start at ₹20,000. Final features are confirmed after consultation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there really no advance payment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For these starter Android consultations and packages we begin without asking for advance payment. Work milestones are confirmed before development starts.',
      },
    },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Android App Development',
  serviceType: 'Android application development',
  description:
    'Starter Android app development for service marketplaces, ecommerce, quick commerce, food delivery, transport, fintech and community apps in India.',
  url: `${APP_CONFIG.websiteUrl}${path}`,
  provider: {
    '@type': 'Organization',
    name: APP_CONFIG.name,
    url: APP_CONFIG.websiteUrl,
    telephone: APP_CONFIG.contactPhoneE164,
  },
  areaServed: { '@type': 'Country', name: 'India' },
  offers: [
    {
      '@type': 'Offer',
      name: 'Single vendor ecommerce Android app starter',
      price: '15000',
      priceCurrency: 'INR',
    },
    {
      '@type': 'Offer',
      name: 'Android app starter package',
      price: '20000',
      priceCurrency: 'INR',
    },
  ],
};

export default function AndroidAppDevelopmentPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <AndroidAppLanding />
    </>
  );
}
