import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HOO — Hold Our Own | Premium Streetwear",
  description:
    "HOO is a premium streetwear brand built on resilience, loyalty, and self-determination. Shop the collection.",
  keywords: ["HOO", "Hold Our Own", "streetwear", "urban fashion", "premium apparel"],
  openGraph: {
    title: "HOO — Hold Our Own",
    description: "Streetwear inspired by resilience, loyalty, and self-determination.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable}`}
    >
      <body className="bg-brand-dark text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
