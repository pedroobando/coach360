import type { Metadata } from 'next';
import './globals.css';
import { ProviderMain } from '@/components';

export const metadata: Metadata = {
  title: {
    template: '%s - Restaurant',
    default: 'Inicio - Restaurant',
  },
  description: 'La Vista tr',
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
