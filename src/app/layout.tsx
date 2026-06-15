import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Debt Guardian Legal Consultancy | Debt Settlement Lawyer India",
  description: "Expert legal help for personal loan defaults, credit card debt, recovery harassment and debt settlement in India. Stop harassment. Settle smart. Start fresh.",
  openGraph: {
    title: "Debt Guardian Legal Consultancy | Debt Settlement Lawyer India",
    description: "Expert legal help for personal loan defaults, credit card debt, recovery harassment and debt settlement in India.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Debt Guardian Legal Consultancy",
    description: "Expert legal help for personal loan defaults, credit card debt, and recovery harassment.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
