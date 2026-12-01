import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { dataPortofolio } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const { seo } = dataPortofolio;

export const metadata: Metadata = {
  metadataBase: new URL(seo.urlSitus),
  title: seo.judul,
  description: seo.deskripsi,
  openGraph: {
    title: seo.judul,
    description: seo.deskripsi,
    url: "/",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col font-sans text-base leading-relaxed tracking-[-0.006em]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
