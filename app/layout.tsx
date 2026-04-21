import type {Metadata} from 'next';
import { Cormorant_Garamond, Inter, Great_Vibes } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-cursive',
});

export const metadata: Metadata = {
  title: 'Shivansh | AI & Full-Stack Developer',
  description: 'Portfolio of Shivansh, a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, based in Noida, India.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${greatVibes.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-[#050505] text-[#f5f2ed] antialiased selection:bg-[#0ea5e9] selection:text-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

