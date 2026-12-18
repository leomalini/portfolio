import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/ui/navbar";
import Footer from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Leonardo Malini Coradini, desenvolvedor Full Stack (React, Next.js, TypeScript, C# e .NET). Automação com IA, sites, CRMs e sistemas sob medida. Veja projetos, experiência e entre em contato.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Desenvolvedor Full Stack`,
    template: `%s | ${site.shortName}`,
  },
  description,
  keywords: [
    "Leonardo Malini Coradini",
    "Desenvolvedor Full Stack",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "C#",
    ".NET",
    "Portfólio",
    "Automação com IA",
    "Atendimento com IA no WhatsApp",
    "Criação de sites",
    "CRM sob medida",
    "Espírito Santo",
  ],
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Desenvolvedor Full Stack`,
    description,
    images: [{ url: "/images/profile.jpeg", width: 400, height: 400 }],
  },
  twitter: {
    card: "summary",
    title: `${site.name} | Desenvolvedor Full Stack`,
    description,
    images: ["/images/profile.jpeg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ScrollProgress />
            <Header />
            <main id="content">{children}</main>
            <Footer />
            <Analytics />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
