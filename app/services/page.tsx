import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services: Web, Mobile, E-commerce, UI/UX & Integrations",
  description:
    "Custom website development, mobile apps, Shopify and WooCommerce stores, UI/UX design, GoHighLevel funnels and software/API integrations by Arrdas LLC.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Our Services"
        subtitle="Design, development, e-commerce and automation services that help businesses launch, sell and grow online."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {services.map((s) => (
              <div className="card" key={s.slug} id={s.slug}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Platforms &amp; Technology</span>
            <h2>Tools we build with</h2>
          </div>
          <div className="platforms">
            {["Next.js", "React", "Node.js", "Shopify", "Shopify Plus", "WooCommerce", "WordPress", "Elementor",
              "GoHighLevel", "React Native", "Flutter", "Figma", "Stripe", "PayPal", "Zapier", "Make", "OpenAI API",
              "Google Analytics 4", "Vercel", "AWS"].map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Ongoing Care</span>
            <h2>Website maintenance &amp; support plans</h2>
            <p style={{ marginTop: 16 }}>
              After launch, we keep your site secure, updated and performing well. Plans are billed
              monthly and can be cancelled anytime with 30 days&apos; notice.
            </p>
            <ul className="checklist">
              <li>Plugin, theme and platform updates</li>
              <li>Daily backups and uptime monitoring</li>
              <li>Security scanning and malware cleanup</li>
              <li>Monthly content edits and small changes</li>
              <li>Performance and SEO health reports</li>
            </ul>
          </div>
          <div className="panel">
            <h3>Deliverables on every project</h3>
            <ul className="checklist">
              <li style={{ color: "#fff" }}>Written proposal &amp; project timeline</li>
              <li style={{ color: "#fff" }}>Responsive, accessible design</li>
              <li style={{ color: "#fff" }}>On-page SEO &amp; analytics setup</li>
              <li style={{ color: "#fff" }}>Full ownership of code &amp; assets</li>
              <li style={{ color: "#fff" }}>Training video &amp; documentation</li>
            </ul>
            <Link href="/pricing" className="btn btn-primary" style={{ marginTop: 26 }}>See Pricing</Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
