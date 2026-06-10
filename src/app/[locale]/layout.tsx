import type { Metadata } from "next";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { profile } from "@/content/profile";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bobguiogna.vercel.app";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : "fr";

  const title =
    l === "fr"
      ? "Bob Guiogna — Ingénieur Logiciel Full-Stack & Stratège Marketing | Yaoundé"
      : "Bob Guiogna — Full-Stack Software Engineer & Marketing Strategist | Cameroon";
  const description =
    l === "fr"
      ? "Développeur full-stack & stratège marketing à Yaoundé. Applications web & mobiles, ERP, stratégie marketing. Discutons de votre projet."
      : "Full-stack developer & marketing strategist. Web & mobile apps, ERP systems, growth strategy. Let's build your product.";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      "Bob Guiogna",
      "full-stack developer Cameroon",
      "Next.js developer",
      "web app development",
      "mobile app development",
      "marketing strategy",
      "ERP",
      "freelance Yaoundé",
    ],
    authors: [{ name: profile.name }],
    alternates: {
      canonical: `/${l}`,
      languages: { fr: "/fr", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: l === "fr" ? "fr_FR" : "en_US",
      url: `${SITE_URL}/${l}`,
      title,
      description,
      siteName: profile.name,
    },
    twitter: { card: "summary_large_image", title, description },
    icons: { icon: "/favicon.ico" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} suppressHydrationWarning className={`${poppins.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh flex flex-col bg-bg text-fg">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer locale={locale} />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
