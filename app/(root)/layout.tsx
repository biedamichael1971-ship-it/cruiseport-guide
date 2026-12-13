import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'CruisePort Guide',
  robots: { index: true, follow: true },
};

// Eigenes Root-Layout für die Weiterleitungsseite "/" (Sprachwahl).
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
