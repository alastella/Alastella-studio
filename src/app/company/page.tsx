import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { PRODUCTS } from "@/components/ui";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Company: Alastella",
  description: `Alastella is the trading name of ${COMPANY.legalName}, the company that builds and operates HazardSign AI, Eyeline Studio, Captain, Xanthe and Pelicity.`,
  alternates: { canonical: "/company" },
};

export default function Company() {
  return (
    <LegalPage
      eyebrow="Company"
      title="Who runs Alastella"
      lead={`Alastella is the trading name of ${COMPANY.legalName}. The company builds and operates the products below and is the party you deal with when you use or pay for them.`}
    >
      <dl className="legal__facts">
        <dt>Legal name</dt><dd>{COMPANY.legalName}</dd>
        <dt>Trading name</dt><dd>{COMPANY.tradingName}</dd>
        {COMPANY.email && <><dt>Email</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></>}
      </dl>
      <h2 className="legal__h">Products we operate</h2>
      <ul>
        <li><a href={PRODUCTS.hazardsign} target="_blank" rel="noreferrer">HazardSign AI</a></li>
        <li><a href={PRODUCTS.eyeline} target="_blank" rel="noreferrer">Eyeline Studio</a></li>
        <li><a href={PRODUCTS.captain} target="_blank" rel="noreferrer">Captain</a></li>
        <li><a href={PRODUCTS.xanthe} target="_blank" rel="noreferrer">Xanthe</a></li>
        <li><a href={PRODUCTS.pelicity} target="_blank" rel="noreferrer">Pelicity</a></li>
      </ul>
      <p>
        Hazardsecurity (hazardsecurity.xyz) is a former name of Alastella. HazardSign AI, Eyeline Studio and Captain each have
        their own privacy policy and terms, and Xanthe has its own privacy policy, all linked from inside the product. Pelicity has no
        accounts and doesn&apos;t ask for your details.
      </p>
      <h2 className="legal__h">Getting in touch</h2>
      <p>
        For help with a product, see <Link href="/support">Support</Link>. For questions about your data, see <Link href="/privacy">Privacy</Link>.
      </p>
    </LegalPage>
  );
}
