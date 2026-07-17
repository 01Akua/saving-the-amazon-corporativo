import type { Metadata } from "next";
import { Schibsted_Grotesk, Public_Sans } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saving The Amazon — Reforestación y conservación de la Amazonía",
  description:
    "Prototipo de dirección visual para Saving The Amazon: fundación colombiana de reforestación y conservación en la Amazonía y los manglares.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${schibsted.variable} ${publicSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream-soft text-ink font-sans">{children}</body>
    </html>
  );
}
