import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { platforms, services } from "@/lib/services";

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
        image="/images/desk-top.jpg"
        title={<>Services built for <span className="serif grad-text">growth.</span></>}
        subtitle="Design, development, e-commerce and automation services that help businesses launch, sell and grow online."
      />

      <section className="section">
        <div className="container">
          {services.map((s, i) => (
            <div className={`zig${i % 2 ? " rev" : ""}`} id={s.slug} key={s.slug}>
              <div className={`zig-img reveal ${i % 2 ? "right" : "left"}`}>
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 900px) 100vw, 580px" />
              </div>
              <div className={`reveal ${i % 2 ? "left" : "right"}`}>
                <span className="num">0{i + 1}</span>
                <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>{s.title}</h2>
                <p className="lead-p">{s.text}</p>
                <ul className="checklist">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <Link href="/contact" className="btn btn-outline" style={{ marginTop: 30 }}>Discuss this service <span className="arrow">→</span></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="marquee" aria-label="Technologies we use">
        <div className="marquee-track">
          {[...platforms, ...platforms].map((p, i) => <span key={i} className={i % 4 === 3 ? "s" : undefined}>{p}</span>)}
        </div>
      </div>

      <section className="section dark">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow">Ongoing Care</span>
            <h2>Website maintenance &amp; <span className="serif">support plans.</span></h2>
            <p className="lead-p">
              After launch, we keep your site secure, updated and performing well. Plans are billed monthly
              and can be cancelled anytime with 30 days&apos; notice.
            </p>
            <ul className="checklist">
              <li>Plugin, theme and platform updates</li>
              <li>Daily backups and uptime monitoring</li>
              <li>Security scanning and malware cleanup</li>
              <li>Monthly content edits and small changes</li>
              <li>Performance and SEO health reports</li>
            </ul>
            <Link href="/pricing" className="btn btn-primary" style={{ marginTop: 34 }}>See Plans &amp; Pricing <span className="arrow">→</span></Link>
          </div>
          <div className="zig-img reveal right">
            <Image src="/images/analytics.jpg" alt="Website analytics dashboard on a laptop" fill sizes="(max-width: 900px) 100vw, 580px" />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Included On Every Project</span>
            <h2>What you <span className="serif">always</span> get.</h2>
          </div>
          <div className="grid grid-3">
            {[
              ["Written proposal", "A clear scope, timeline and fixed price before any work starts."],
              ["Responsive design", "Pixel-perfect on phones, tablets and desktops, and built to be accessible."],
              ["SEO & analytics", "On-page SEO, sitemap, schema markup and Google Analytics setup."],
              ["Full ownership", "You own all custom code, designs and content after final payment."],
              ["Training & docs", "A walkthrough video and documentation so your team can manage the site."],
              ["30-day support", "Free bug fixes and adjustments for 30 days after launch."],
            ].map(([t, d], i) => (
              <div className={`card reveal d${(i % 3) + 1}`} key={t}>
                <span className="n">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
