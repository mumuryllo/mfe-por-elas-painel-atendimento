import React from 'react';
import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { AppProviders } from './providers';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'Projeto Por Elas | Painel Administrativo',
  description: 'Gestão de atendimento e acolhimento - Projeto Por Elas',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body style={{ margin: 0, backgroundColor: '#FAF6F3' }}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}