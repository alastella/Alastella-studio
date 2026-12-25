import { Hero, Nav } from "@/components/Hero";
import { Closing, Community, Principles, Tools } from "@/components/Sections";
import { COMPANY } from "@/lib/company";

// Structured data: the company, its website and its live products. Contact details appear once confirmed in lib/company.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.alastella.com/#org",
      name: COMPANY.tradingName,
      legalName: COMPANY.legalName,
      alternateName: ["Hazardsecurity", "Hazard Security", "hazardsecurity.xyz"],
      url: "https://www.alastella.com",
      logo: "https://www.alastella.com/icon.svg",
      description: "An AI software development company building AI software for everyday use.",
      sameAs: ["https://github.com/alastella"],
      ...(COMPANY.email && {
        email: COMPANY.email,
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: COMPANY.email, url: "https://www.alastella.com/support" },
      }),
    },
    { "@type": "WebSite", "@id": "https://www.alastella.com/#site", url: "https://www.alastella.com", name: "Alastella", alternateName: ["Hazardsecurity", "Hazard Security"], publisher: { "@id": "https://www.alastella.com/#org" } },
    {
      "@type": "SoftwareApplication",
      name: "HazardSign AI",
      url: "https://sign.alastella.com/",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", price: "500", priceCurrency: "NGN" },
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Eyeline Studio",
      url: "https://eyeline.alastella.com/",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", price: "3000", priceCurrency: "NGN" },
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Captain",
      url: "https://captain.alastella.com/",
      description: "Never freeze in an interview again. As each question is asked, Captain shows short talking points from your own résumé and the job description in a thin strip under your webcam, so you keep eye contact and answer in your own words. For Mac and Windows.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "macOS, Windows",
      offers: { "@type": "Offer", price: "6000", priceCurrency: "NGN" },
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Xanthe",
      url: "https://xanthe.alastella.com/",
      description: "Show Xanthe what's wanted, and it guides you through the task on your own screen, then points to mistakes before you send. For Mac and Windows.",
      applicationCategory: "ProductivityApplication",
      operatingSystem: "macOS, Windows",
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Pelicity",
      url: "https://pelicity.alastella.com/",
      description: "Pick real hardware parts by name and model, see if they fit together, and see what you could build.",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "meetadev",
      url: "https://www.meetadev.xyz/",
      description: "Free networking app for DevFest and GDG events, made by Alastella as a community project.",
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "You Wrapped",
      url: "https://wrapped.alastella.com/",
      description: "Free yearly wrap of your GitHub, LinkedIn and X activity, made by Alastella as a community project.",
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
      publisher: { "@id": "https://www.alastella.com/#org" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Nav />
      <main>
        <Hero />
        <Tools />
        <Community />
        <Principles />
      </main>
      <Closing />
    </>
  );
}
