import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "DANA - Dompet Digital #1 Indonesia",
  description: "Dompet digital andalan untuk transaksi sehari-hari.",
  icons: {
    icon: [
      { url: "/Dana-logo.png", type: "image/png", sizes: "16x16" },
      { url: "/Dana-logo.png", type: "image/png", sizes: "32x32" },
      { url: "/Dana-logo.png", type: "image/png", sizes: "48x48" },
      { url: "/Dana-logo.png", type: "image/png", sizes: "64x64" },
    ],
    shortcut: "/Dana-logo.png",
    apple: "/Dana-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-slate-50 font-sans text-slate-800 antialiased selection:bg-brand-blue selection:text-white">
        {children}
      </body>
    </html>
  );
}
