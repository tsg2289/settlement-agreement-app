import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Settlement Agreement App | AI-Powered Legal Drafting',
  description: 'Professional settlement agreement drafting with AI assistance. SOC2 compliant, secure, and efficient.',
  keywords: ['legal', 'settlement', 'agreement', 'AI', 'drafting', 'attorney'],
  authors: [{ name: 'Settlement Agreement App' }],
  creator: 'Settlement Agreement App',
  publisher: 'Settlement Agreement App',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Settlement Agreement App',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

