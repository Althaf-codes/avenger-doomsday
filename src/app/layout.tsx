import type { Metadata, Viewport } from "next";
import { Anton, Cinzel, Manrope, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Dock } from "@/components/Dock";
import { MotionGovernor } from "@/components/MotionGovernor";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/data/site";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["500", "700", "900"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: the MCU in story order, before Avengers: Doomsday`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}: the MCU in story order`, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#030504", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${cinzel.variable} ${manrope.variable} ${plexMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <noscript>
          <style>{`[data-reveal],.card-in{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a href="#main" className="label fixed left-3 top-3 z-[100] -translate-y-24 bg-emerald px-3 py-2 text-void focus:translate-y-0">
          Skip to content
        </a>
        <div className="atmosphere" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Dock />
        <MotionGovernor />
        <Analytics />
      </body>
    </html>
  );
}
