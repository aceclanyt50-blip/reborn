import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "REBORN. — THE OUTGROWN COLLECTION",
  description:
    'REBORN. — THE OUTGROWN COLLECTION. "Every version had to die." Premium contemporary streetwear built for outgrowing the old version of yourself.',
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-body bg-ink text-bone">
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;} .img-reveal::after{display:none !important;}`}</style>
        </noscript>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
