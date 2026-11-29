import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Pricing & FAQ",
  description:
    "Transparent starting prices for websites, e-commerce stores, mobile apps and maintenance plans from Arrdas LLC, plus answers to common questions.",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "Starter Website",
    price: "$1,500",
    note: "one-time, starting at",
    desc: "For small businesses that need a professional online presence.",
    items: ["Up to 5 pages", "Mobile-responsive design", "Contact form & Google Maps", "Basic on-page SEO", "2 revision rounds", "2–3 week delivery"],
  },
  {
    name: "E-commerce Store",
    price: "$3,500",
    note: "one-time, starting at",
    desc: "Shopify or WooCommerce store built to sell.",
    items: ["Custom theme design", "Up to 50 products imported", "Payments, shipping & taxes setup", "Email & abandoned-cart flows", "Analytics & conversion tracking", "4–6 week delivery"],
    featured: true,
  },
  {
    name: "Custom App / Platform",
    price: "$8,000",
    note: "one-time, starting at",
    desc: "Web apps, mobile apps and complex integrations.",
    items: ["Discovery & technical planning", "UI/UX design in Figma", "Custom frontend & backend", "Third-party API integrations", "QA testing & deployment", "Timeline per scope"],
  },
];

const care = [
  { name: "Basic Care", price: "$99", items: ["Monthly updates", "Weekly backups", "Uptime monitoring"] },
  { name: "Growth Care", price: "$249", items: ["Everything in Basic", "Daily backups & security scans", "2 hours of edits / month"] },
  { name: "Priority Care", price: "$499", items: ["Everything in Growth", "5 hours of edits / month", "Priority same-day response"] },
];

const faqs = [
  ["How does payment work?", "Most projects are billed 50% upfront to reserve your start date and 50% at launch. Larger projects can be split into milestone payments. We accept major credit/debit cards and bank transfer. All prices are in US dollars."],
  ["Are these prices final?", "The prices above are starting points. After a free consultation we send a written proposal with a fixed price for the agreed scope. You only pay what is in the proposal you approve."],
  ["How long does a project take?", "A starter website usually takes 2–3 weeks, an e-commerce store 4–6 weeks, and custom apps 8+ weeks depending on scope. Your proposal includes a detailed timeline."],
  ["Who owns the website when it's finished?", "You do. After final payment, all custom code, designs and content we created for you are transferred to you."],
  ["Do you offer refunds?", "Yes, according to our Refund & Cancellation Policy. Deposits are refundable before work starts, and payments are prorated based on the work completed."],
  ["Do you work with clients outside the US?", "Yes. We work with clients worldwide and communicate by email, video call and project-management tools."],
  ["Can you redesign or fix my existing site?", "Absolutely. We regularly migrate, redesign, speed-optimize and fix existing Shopify, WooCommerce, WordPress and GoHighLevel sites."],
];

export default function PricingPage() {
  return (
    <>
      <PageHero crumb="Pricing" image="/images/payment.jpg" title={<>Simple, <span className="serif grad-text">transparent</span> pricing.</>} subtitle="Clear starting prices. Every project gets a written, fixed-price proposal before any work begins." />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {plans.map((p) => (
              <div className={`card price-card${p.featured ? " featured" : ""}`} key={p.name}>
                {p.featured && <span className="badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="price">{p.price}</div>
                <small className="price-note">{p.note}</small>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href="/contact" className={`btn ${p.featured ? "btn-primary" : "btn-outline"}`}>Request a Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Maintenance Plans</span>
            <h2>Monthly website care</h2>
            <p>Billed monthly. Cancel anytime with 30 days&apos; written notice.</p>
          </div>
          <div className="grid grid-3">
            {care.map((c) => (
              <div className="card price-card" key={c.name}>
                <h3>{c.name}</h3>
                <div className="price">{c.price}<small> / month</small></div>
                <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href="/contact" className="btn btn-outline">Get Started</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 30, fontSize: ".9rem" }}>
            See our <Link href="/terms-of-service">Terms of Service</Link> and{" "}
            <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link> for full details.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }),
        }}
      />
      <Cta />
    </>
  );
}
