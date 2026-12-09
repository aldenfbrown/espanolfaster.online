import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Español / Faster — Five ways to learn Spanish',
  description:
    'Build a practical Spanish learning habit with five effective methods.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
