import type { Metadata } from "next";
import {
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-latin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ركيزة للحلول الرقمية | Rakeezah Tech — هندسة البرمجيات والأنظمة المؤسسية",
    template: "%s | ركيزة للحلول الرقمية",
  },
  description:
    "شركة هندسة برمجيات وأنظمة مؤسسية سعودية متخصصة في تطوير المنصات السحابية، أنظمة ERP و SaaS، وكلاء الذكاء الاصطناعي، والأنظمة المكانية GIS.",
  keywords: [
    "هندسة برمجيات السعودية",
    "تطوير أنظمة ERP",
    "الذكاء الاصطناعي للمنشآت",
    "أنظمة GIS PostGIS",
    "Rakeezah Tech",
    "Saudi Software Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`dark ${ibmPlexArabic.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#FAFAFA] text-[#09090B] dark:bg-[#09090B] dark:text-[#F8FAFC] transition-colors duration-300"
      >
        <ThemeProvider>
          <AuthProvider>
            <AmbientBackground />
            <LanguageProvider>
              <Navbar />
              <main className="relative z-10 flex-1">{children}</main>
              <Footer />
            </LanguageProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
