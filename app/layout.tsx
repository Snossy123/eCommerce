import './globals.css';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Uomo Store',
  description: 'Modern e‑commerce built with Next.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="theme-color" content="#C32929" />
      </head>
      <body className="h-full bg-white text-gray-800" style={{
        '--theme-color': '#C32929',
        '--theme-hover': '#992020',
        '--text-color': '#767676',
        '--link-color': '#222222',
        '--heading-color': '#222222',
        '--font-main': 'Jost, sans-serif',
        '--font-heading': 'Jost, sans-serif',
      } as CSSProperties}>
        <Providers>
          <div className="flex min-h-full flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
