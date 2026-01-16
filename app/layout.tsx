import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Jamia Noorul Huda | Premier Arabic College & Islamic Madrasa in Nellore",
  description: "Premier Arabic College and Islamic Madrasa in Santhi Nagar, Nellore. Excellence in Islamic and Arabic education with free food for students and a nurturing environment.",
  keywords: "Arabic College, Islamic Madrasa, Nellore, Jamia Noorul Huda, Islamic Education, Arabic Studies, Quran, Hadith, Andhra Pradesh",
  authors: [{ name: "Jamia Noorul Huda" }],
  openGraph: {
    title: "Jamia Noorul Huda - Arabic College & Madrasa",
    description: "Premier Arabic College and Islamic Madrasa in Nellore offering quality Islamic and Arabic education.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jamia Noorul Huda - Arabic College & Madrasa",
    description: "Premier Arabic College and Islamic Madrasa in Nellore",
  },
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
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
        <meta name="theme-color" content="#047857" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
