import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { LeadModalProvider } from '@/hooks/use-lead-modal';

export const metadata: Metadata = {
  title: 'Apex Fitness',
  description: 'Transform Your Body, Transform Your Life.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <LeadModalProvider>
          {children}
        </LeadModalProvider>
        <Toaster />
      </body>
    </html>
  );
}
