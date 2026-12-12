import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "./RegisterSW";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0e17",
};

const SITE = "https://games-alrubaish.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "ألعاب محمد الربيش",
  description: "ألعاب جماعية ورقية ورقمية من تصميم محمد الربيش: ورق المافيا، لقطناك، الجاسوس. افتح وابدأ مع الشلة.",
  applicationName: "ألعاب محمد الربيش",
  icons: { icon: "/icons/icon.svg", apple: "/icons/icon-192.png" },
  appleWebApp: { capable: true, title: "ألعاب محمد الربيش", statusBarStyle: "black-translucent" },
  openGraph: {
    title: "ألعاب محمد الربيش",
    description: "ورق المافيا، لقطناك، الجاسوس… ألعاب الشلة في مكان واحد.",
    locale: "ar_SA",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ألعاب محمد الربيش" }],
  },
  twitter: { card: "summary_large_image", title: "ألعاب محمد الربيش", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
