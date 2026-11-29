import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arrdas LLC, a Wyoming-based digital design and development company building websites, apps and e-commerce for businesses worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About" title="About Arrdas LLC" subtitle="A digital design and development company that turns business ideas into polished, user-friendly products." />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2>Design, engineering and real results</h2>
            <p style={{ marginTop: 16 }}>
              Arrdas LLC is a limited liability company registered in the State of Wyoming, USA, with our
              business address at {fullAddress}. We design and develop custom websites, mobile apps,
              e-commerce stores and software integrations for small businesses, growing brands and
              startups around the world.
            </p>
            <p style={{ marginTop: 12 }}>
              Our team of designers, developers and project managers works remotely. Every client
              works directly with us from the first consultation through launch and ongoing support.
              We keep the process simple: clear proposals, honest timelines and regular communication.
            </p>
          </div>
          <div className="panel">
            <h3>Company information</h3>
            <ul className="checklist">
              <li style={{ color: "#fff" }}>Legal name: {site.name}</li>
              <li style={{ color: "#fff" }}>Entity type: Limited Liability Company (Wyoming)</li>
              <li style={{ color: "#fff" }}>Address: {fullAddress}</li>
              <li style={{ color: "#fff" }}>Email: {site.email}</li>
              <li style={{ color: "#fff" }}>Phone: {site.phone}</li>
              <li style={{ color: "#fff" }}>Hours: {site.hours}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How We Operate</span>
            <h2>Our business activities</h2>
            <p>What we do, how we deliver it and how clients pay for it.</p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="icon">🧭</div>
              <h3>What we sell</h3>
              <p>Professional services: website and app design and development, e-commerce store setup, UI/UX design, software integration, and monthly maintenance plans. We do not sell physical products.</p>
            </div>
            <div className="card">
              <div className="icon">📄</div>
              <h3>How we deliver</h3>
              <p>Every engagement starts with a written proposal that sets out the scope, timeline and price. Work is delivered digitally through staging links, file handover and deployment to your hosting.</p>
            </div>
            <div className="card">
              <div className="icon">💳</div>
              <h3>How clients pay</h3>
              <p>Clients pay by invoice in USD, usually 50% upfront and 50% at launch, or by milestone. Maintenance plans are billed monthly. Refunds follow our published Refund Policy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Values</span>
            <h2>What drives us</h2>
          </div>
          <div className="grid grid-4">
            <div className="card"><div className="icon">🤝</div><h3>Partnership</h3><p>We collaborate closely and treat every project like our own business.</p></div>
            <div className="card"><div className="icon">🔍</div><h3>Transparency</h3><p>Fixed quotes, clear timelines and honest communication.</p></div>
            <div className="card"><div className="icon">🏆</div><h3>Quality</h3><p>Clean code, careful design and thorough testing before launch.</p></div>
            <div className="card"><div className="icon">📈</div><h3>Results</h3><p>We build to support your goals: leads, sales and growth.</p></div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
