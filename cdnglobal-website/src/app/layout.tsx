import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CDNGLOBAL - Strategic Commercial Real Estate Advisors",
  description: "Trusted commercial real estate advisory and brokerage company serving clients across Canada. Expert tenant representation, investment sales, and property management services.",
  keywords: ["commercial real estate", "tenant representation", "investment sales", "property management", "Canada", "Toronto", "Vancouver", "Calgary"],
  authors: [{ name: "CDNGLOBAL" }],
  creator: "CDNGLOBAL",
  publisher: "CDNGLOBAL",
  openGraph: {
    title: "CDNGLOBAL - Strategic Commercial Real Estate Advisors",
    description: "Trusted commercial real estate advisory and brokerage company serving clients across Canada.",
    url: "https://cdnglobal.com",
    siteName: "CDNGLOBAL",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "CDNGLOBAL - Strategic Commercial Real Estate Advisors",
    description: "Trusted commercial real estate advisory and brokerage company serving clients across Canada.",
    creator: "@cdnglobal",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
