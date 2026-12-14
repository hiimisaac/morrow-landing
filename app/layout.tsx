import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Morrow — Your day. Beautifully clear.',
  description:
    'Explore the forecast through six Lenses and find time for the things you love with My Day. Free for iPhone and iPad, with optional Morrow Plus.',
  icons: { icon: '/morrow.png' },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
