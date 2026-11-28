import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const manrope = localFont({
  src: './fonts/Manrope-Variable.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '400 800',
  fallback: ['system-ui', 'Segoe UI', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'GymTrack — Pelacak Kebugaran',
  description:
    'Workout, nutrisi, dan progress kebugaran dalam satu tempat yang tenang dan terasa personal.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${manrope.variable} bg-cream font-sans text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}
