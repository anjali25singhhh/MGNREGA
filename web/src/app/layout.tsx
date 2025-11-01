import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Voice, Our Rights | MGNREGA Insights',
  description: 'Track and understand MGNREGA performance in your district',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      </head>
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
