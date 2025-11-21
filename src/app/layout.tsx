import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { ClientProviders } from '@/components/providers/client-providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduAI',
  description: 'An AI-powered School Assistant Chatbot',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Source+Code+Pro:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased min-h-screen')}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
