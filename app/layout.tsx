import type {Metadata} from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Inder Dev | AI & Full-Stack Developer',
  description: 'Portfolio of Inder Dev, an AI & Machine Learning enthusiast and MERN Stack Developer based in Delhi, India.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-[#050505] text-[#f5f2ed] antialiased selection:bg-[#c5a059] selection:text-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
