import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Sahabaj Alam - Product Support & Fullstack Developer",
  description: "Product support candidate with practical experience building and supporting mobile apps and web APIs. Passionate about building user-first products and helping users succeed.",
  keywords: ["Product Support", "Fullstack Developer", "Web3", "React", "Node.js", "Community Builder"],
  authors: [{ name: "Sahabaj Alam" }],
  creator: "Sahabaj Alam",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sahabajalam.dev",
    title: "Sahabaj Alam - Product Support & Fullstack Developer",
    description: "Product support candidate with practical experience building and supporting mobile apps and web APIs.",
    siteName: "Sahabaj Alam Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahabaj Alam - Product Support & Fullstack Developer",
    description: "Product support candidate with practical experience building and supporting mobile apps and web APIs.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}