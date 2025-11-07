import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Aifluence',
  description: 'AI-powered learning and content platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;500;700&family=Inter:wght@400;500;600;700&family=Kaisei+Tokumin:wght@400;700;800&family=Lobster&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-transparent">
        <div className="fixed inset-0 -z-10 h-full w-full bg-[url(/background.svg)] bg-cover bg-center bg-no-repeat"></div>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
