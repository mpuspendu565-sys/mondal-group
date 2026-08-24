import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mondal Group of Construction | Building Dreams. Delivering Trust.',
  description: 'Complete construction, materials, furniture and home financing solutions.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
