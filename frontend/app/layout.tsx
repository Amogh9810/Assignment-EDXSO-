import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Signal Stack',
  description: 'Research assistant for competitive intelligence',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <main className="min-h-screen flex flex-col items-center justify-center p-4">
          {children}
        </main>
      </body>
    </html>
  );
}