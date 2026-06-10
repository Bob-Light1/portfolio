import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { profile } from "@/content/profile";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Collaborations } from "@/components/sections/Collaborations";
import { Vision } from "@/components/sections/Vision";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title[l],
    email: `mailto:${profile.email}`,
    telephone: profile.phoneDisplay,
    address: { "@type": "PostalAddress", addressLocality: "Yaoundé", addressCountry: "CM" },
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: ["Web development", "Mobile development", "Next.js", "Marketing strategy", "Artificial Intelligence"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero locale={l} />
      <About locale={l} />
      <Services locale={l} />
      <Projects locale={l} />
      <Skills locale={l} />
      <Collaborations locale={l} />
      <Vision locale={l} />
      <Testimonials locale={l} />
      <Contact locale={l} />
    </>
  );
}
