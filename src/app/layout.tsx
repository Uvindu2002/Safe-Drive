import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Drink & Drive Safe | Professional Chauffeur Service in Sri Lanka",
  description: "Hire a professional driver in Sri Lanka after a night out. We provide safe and reliable chauffeur services to get you and your vehicle home safely. 24/7 service, verified drivers, reasonable fares.",
  keywords: "chauffeur service Sri Lanka, hire driver, safe ride home, drink and drive safe, designated driver, professional driver hire, night out driver",
  authors: [{ name: "Drink & Drive Safe" }],
  openGraph: {
    title: "Drink & Drive Safe | Professional Chauffeur Service in Sri Lanka",
    description: "Need a driver after a night out? Hire a professional chauffeur to drive you home safely in your own vehicle. 24/7 service available.",
    type: "website",
    locale: "en_US",
    siteName: "Drink & Drive Safe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drink & Drive Safe | Professional Chauffeur Service",
    description: "Hire a professional driver to get you and your car home safely. 24/7 service in Sri Lanka.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className={`${outfit.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
