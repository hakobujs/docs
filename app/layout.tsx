import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { DocsLayoutClient } from './docs-layout.client';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Hakobu Docs',
    template: '%s — Hakobu',
  },
  description:
    'Documentation for Hakobu — the modern Node.js packager. Package your app into a standalone cross-platform binary.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <DocsLayoutClient tree={source.getPageTree()} options={baseOptions()}>
          {children}
        </DocsLayoutClient>
      </body>
    </html>
  );
}
