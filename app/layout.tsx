import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "nog digital | Sites e Google Ads para profissionais liberais",
    template: "%s | nog digital",
  },
  description:
    "Estúdio familiar que cria sites e cuida dos seus anúncios no Google. Presença profissional e clientes chegando, sem você ter que entender de tecnologia.",
  keywords: [
    "criação de sites",
    "gestão de Google Ads",
    "tráfego pago",
    "sites para profissionais liberais",
    "agência digital",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE.url,
    siteName: "nog digital",
    title: "nog digital | Sites e Google Ads para profissionais liberais",
    description:
      "Estúdio familiar que cria sites e cuida dos seus anúncios no Google. Presença profissional e clientes chegando.",
  },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="grain min-h-[100dvh] bg-bg text-text">{children}</body>
    </html>
  );
}
