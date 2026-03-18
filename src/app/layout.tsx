import type { Metadata } from 'next';
import './globals.css';
import { ProviderMain } from '@/components';

export const metadata: Metadata = {
  title: {
    template: '%s - Coach360',
    default: 'Inicio - Coach360',
  },
  description: 'Coach360 - Plataforma de entrenamiento y nutrición deportiva',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <ProviderMain>{children}</ProviderMain>
    </html>
  );
}
