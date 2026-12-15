import type { Metadata, Viewport } from 'next';
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const viewport: Viewport = { themeColor: '#07080A' };

export const metadata: Metadata = {
  metadataBase: new URL('https://nayantsrivastava.in'),
  title: {
    template: '%s — Nayant Srivastava',
    default: 'Nayant Srivastava — AI & Systems Engineer',
  },
  description:
    'Personal Engineering Atelier & Tech Hub of Nayant Srivastava. Exploring computation through artificial intelligence, systems, algorithms, mathematics, graphics, and interactive worlds.',
  keywords: [
    'Nayant Srivastava',
    'ByteLogic',
    'Engineer',
    'Researcher',
    'Builder',
    'Systems Engineering',
    'Artificial Intelligence',
    'Reinforcement Learning',
    'Computer Graphics',
    'Vulkan',
    'Algorithms',
    'Computational Mathematics',
    'Personal Tech Hub',
  ],
  authors: [{ name: 'Nayant Srivastava', url: 'https://nayantsrivastava.in' }],
  creator: 'Nayant Srivastava',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nayantsrivastava.in',
    title: 'Nayant Srivastava — AI & Systems Engineer',
    description:
      'Exploring computation through artificial intelligence, systems, algorithms, mathematics, graphics, and interactive worlds.',
    siteName: 'Nayant Srivastava',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nayant Srivastava — AI & Systems Engineer',
    description:
      'Exploring computation through artificial intelligence, systems, algorithms, mathematics, graphics, and interactive worlds.',
    creator: '@nayantsrivastava',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="site"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-dvh bg-bg font-sans text-fg">
        <div className="site-backdrop" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
