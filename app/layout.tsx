import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ConsorcioPRO — Marketplace de Cotas com Escrow',
  description:
    'A plataforma MaaS mais segura para negociação de cotas de consórcio. Escrow integrado, White Label para corretoras e radar de oportunidades FIDC.',
  keywords: 'consórcio, cotas canceladas, marketplace, escrow, FIDC, B2B2C',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
