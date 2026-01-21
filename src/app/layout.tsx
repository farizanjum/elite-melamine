import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elite Melamine | Premium Tableware Solutions UAE",
  description: "Engineered for the world's finest dining experiences. Premium melamine tableware trusted by leading hotels and restaurants across the UAE.",
  keywords: "melamine, tableware, UAE, Dubai, premium, dining, hotels, restaurants, dinnerware, hospitality",
  authors: [{ name: "Elite Melamine" }],
  robots: "index, follow",
  openGraph: {
    title: "Elite Melamine | Premium Tableware Solutions UAE",
    description: "Engineered for the world's finest dining experiences. The durability of melamine, the soul of ceramic.",
    type: "website",
    locale: "en_AE",
    siteName: "Elite Melamine",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Melamine | Premium Tableware Solutions UAE",
    description: "Engineered for the world's finest dining experiences.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <meta name="theme-color" content="#020617" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased bg-[#020617] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
