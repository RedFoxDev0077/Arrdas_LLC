import Link from "next/link";
import Cta from "@/components/Cta";
import PortfolioGrid from "@/components/PortfolioGrid";
import { services } from "@/lib/services";
import { projects } from "@/lib/portfolio";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Digital Design &amp; Development Studio</span>
            <h1>
              Turning Your Business Ideas into <span>Polished Digital Products</span>
            </h1>
            <p className="lead">
              Arrdas LLC builds custom websites, mobile apps, e-commerce stores and software integrations
              for businesses worldwide. We combine strong design with solid engineering, from concept to launch.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">Get a Free Quote →</Link>
              <Link href="/portfolio" className="btn btn-ghost">View Our Work</Link>
            </div>
            <div className="trust">
              <span>Shopify</span><span>WooCommerce</span><span>WordPress</span>
              <span>GoHighLevel</span><span>Next.js</span><span>React Native</span>
            </div>
          </div>
          <div className="hero-card">
            <h3>What you get with Arrdas</h3>
            <ul>
              <li>A dedicated project manager &amp; clear timelines</li>
              <li>Written proposal with a fixed scope and price</li>
              <li>Mobile-first, SEO-ready and fast-loading builds</li>
              <li>You own 100% of the code and design files</li>
              <li>30 days of free post-launch support</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="stats">
            <div className="stat"><strong>{projects.length}+</strong><span>Featured projects</span></div>
            <div className="stat"><strong>5</strong><span>Core platforms</span></div>
            <div className="stat"><strong>24h</strong><span>Response time</span></div>
            <div className="stat"><strong>30</strong><span>Days free support</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">About Arrdas LLC</span>
            <h2>We turn ideas into user-friendly digital products</h2>
            <p style={{ marginTop: 16 }}>
              Arrdas LLC is a digital design and development company based in Sheridan, Wyoming. We
              combine design with technical skill to build custom websites, mobile apps, e-commerce
              platforms and software integrations.
            </p>
            <p style={{ marginTop: 12 }}>
              We work closely with each client from concept to launch. Every project gets a clear
              scope, regular updates and a team that cares about quality and results.
            </p>
            <ul className="checklist">
              <li>Clear, fixed-price proposals with no hidden fees</li>
              <li>Weekly progress updates and staging previews</li>
              <li>Ongoing maintenance and growth support</li>
            </ul>
            <Link href="/about" className="btn btn-outline" style={{ marginTop: 28 }}>More About Us</Link>
          </div>
          <div className="panel">
            <h3>Who we work with</h3>
            <p style={{ marginTop: 12 }}>
              Startups, e-commerce brands, restaurants and food producers, healthcare and wellness
              clinics, contractors and home-service companies, and SaaS / AI businesses. We work with
              clients across the US, Europe and Latin America.
            </p>
            <div className="trust" style={{ marginTop: 22 }}>
              <span>E-commerce</span><span>Food &amp; Hospitality</span><span>Healthcare</span>
              <span>Construction</span><span>SaaS &amp; AI</span><span>Creative</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Services</span>
            <h2>Everything you need to launch and grow online</h2>
            <p>One partner for design, development, e-commerce and automation.</p>
          </div>
          <div className="grid grid-3">
            {services.map((s) => (
              <div className="card" key={s.slug}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/services" className="btn btn-outline">Explore All Services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How We Work</span>
            <h2>A simple, transparent process</h2>
          </div>
          <div className="steps">
            <div className="step"><h3>Discovery</h3><p>Free consultation to understand your goals, audience and requirements.</p></div>
            <div className="step"><h3>Proposal</h3><p>A written scope, timeline and fixed quote, approved by you before work begins.</p></div>
            <div className="step"><h3>Design</h3><p>Wireframes and visual designs in Figma, refined with your feedback.</p></div>
            <div className="step"><h3>Development</h3><p>Build, integrate and test on a private staging site you can review anytime.</p></div>
            <div className="step"><h3>Launch &amp; Support</h3><p>Go live, hand over training and files, plus 30 days of free support.</p></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Selected Work</span>
            <h2>Recent projects</h2>
            <p>Stores, websites and funnels on Shopify, WooCommerce, WordPress, GoHighLevel and custom stacks.</p>
          </div>
          <PortfolioGrid limit={8} showFilters={false} />
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/portfolio" className="btn btn-primary">View Full Portfolio ({projects.length} projects)</Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
