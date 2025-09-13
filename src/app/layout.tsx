"use client";

import { useState, useEffect } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { LeadModalProvider } from '@/hooks/use-lead-modal';
import Loader from '@/components/common/loader';

// Metadata cannot be exported from a client component.
// We can either move it to a server component or define it here.
// For simplicity, we define it here.
// export const metadata: Metadata = {
//   title: 'Apex Fitness',
//   description: 'Transform Your Body, Transform Your Life.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en" className="dark">
      <head>
        <title>Apex Fitness</title>
        <meta name="description" content="Transform Your Body, Transform Your Life." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {loading ? (
          <Loader />
        ) : (
          <LeadModalProvider>
            {children}
          </LeadModalProvider>
        )}
        <Toaster />
      </body>
    </html>
  );
}
