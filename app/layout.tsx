import type { Metadata } from 'next';
import { Outfit, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n/language-provider';
import { fr } from '@/lib/i18n/fr';
import { en } from '@/lib/i18n/en';

const display = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '600', '700', '800'],
});

const body = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Tchombé Shop Import (TSI) — Électronique importée de Chine au Cameroun',
  description:
    'TSI sourie et importe des produits électroniques de Chine vers le Cameroun. Précommande, devis, acompte convenu, livraison à Yaoundé et partout au Cameroun.',
  openGraph: {
    title: 'Tchombé Shop Import (TSI)',
    description:
      'Vos envies technologiques, notre expertise à l\u2019import. Chine → Cameroun, sur précommande.',
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-paper text-charcoal">
        <LanguageProvider initialLang="fr" dictionaryFr={fr} dictionaryEn={en}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
