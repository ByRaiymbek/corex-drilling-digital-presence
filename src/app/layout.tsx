import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CoreX Drilling — B2B Industrial Website & Lead Analytics Demo',
  description:
    'Portfolio demo implementing multilingual B2B web delivery (EN/RU/KK), technical SEO, lead funnel, and analytics telemetry.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
