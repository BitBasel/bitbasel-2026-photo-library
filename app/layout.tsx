import type { Metadata } from 'next';
import { DM_Sans, Inter } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BitBasel Miami 2026 photo library',
  description:
    'A branded photo library from BitBasel Miami 2026, The Next Renaissance, at The Sagamore South Beach. Partners browse photos by day and event, open each one large, and download the full-resolution original. A white, gallery-like page with day color bands and photographer credits.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
