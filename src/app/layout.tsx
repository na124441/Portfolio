import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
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

export const viewport: Viewport = { themeColor: '#080B12' };

export const metadata: Metadata = {
  metadataBase: new URL('https://nayantsrivastava.in'),
  title: {
    template: '%s — Nayant Srivastava',
    default: 'Nayant Srivastava — Personal Website & Engineering Tech Hub',
  },
  description:
    'Personal Website & Engineering Tech Hub of Nayant Srivastava. Exploring computation through artificial intelligence, systems, algorithms, mathematics, graphics, and interactive technology.',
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
    title: 'Nayant Srivastava — Personal Website & Engineering Tech Hub',
    description:
      'Exploring computation through artificial intelligence, systems, algorithms, mathematics, graphics, and interactive technology.',
    siteName: 'Nayant Srivastava',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nayant Srivastava — Personal Website & Engineering Tech Hub',
    description:
      'Exploring computation through artificial intelligence, systems, algorithms, mathematics, graphics, and interactive technology.',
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      style={{ '--font-display-face': 'var(--font-space-grotesk)' } as React.CSSProperties}
    >
      <body className="min-h-dvh bg-bg font-sans text-fg">
        <div className="site-backdrop" aria-hidden />
        {children}
      </body>
    </html>
  );
}
