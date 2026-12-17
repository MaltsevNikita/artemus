import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Артемус — футбольные видеоуроки для детей 4–9 лет',
  description:
    'Домашние тренировки по футболу для детей 4–9 лет: короткие видеоуроки, игровые задания и понятная техника от тренера клуба «Артемус».',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b1220',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
