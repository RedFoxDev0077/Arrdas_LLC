import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import Counter from "@/components/Counter";
import PortfolioGrid from "@/components/PortfolioGrid";
import { platforms, services } from "@/lib/services";
import { projects } from "@/lib/portfolio";

const steps = [
  ["Discovery", "A free consultation to understand your goals, audience, competitors and requirements."],
  ["Proposal", "A written scope, timeline and fixed quote that you approve before any work begins."],
  ["Design", "Wireframes and polished visual designs in Figma, refined together with your feedback."],
  ["Development", "We build, integrate and test on a private staging site you can review at any time."],
  ["Launch & Care", "Go live with training, full file handover and 30 days of free post-launch support."],
];

const industries = [
  ["E-commerce & Retail", "Shopify and WooCommerce stores that convert browsers into buyers."],
  ["Food & Hospitality", "Restaurants, bakeries, farms and markets with menus, booking and ordering."],
  ["Healthcare & Wellness", "Clinics and spas with online booking, intake forms and automations."],
  ["Construction & Home Services", "Contractors and roofers with lead-generation sites and CRM pipelines."],
  ["SaaS & AI Startups", "Product marketing sites with demos, pricing and conversion funnels."],
  ["Creative & Media", "Portfolios and publications with image-first, editorial layouts."],
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"><Image src="/images/hero-code.jpg" alt="" fill priority sizes="100vw" /></div>
        <div className="grid-lines" />
        <div className="orb o1" /><div className="orb o2" />
        <div className="container hero-grid">
          <div>
            <div className="pill anim"><b>NEW</b> Now booking projects for 2027</div>
            <h1 className="anim a2">
              Turning business ideas into <span className="serif grad-text">polished</span> digital products.
            </h1>
            <p className="lead anim a3">
              Arrdas LLC designs and builds custom websites, mobile apps, e-commerce stores and software
              integrations for ambitious businesses worldwide, from concept to launch.
            </p>
            <div className="hero-actions anim a4">
              <Link href="/contact" className="btn btn-primary">Get a Free Quote <span className="arrow">→</span></Link>
              <Link href="/portfolio" className="btn btn-ghost">Explore Our Work</Link>
            </div>
            <div className="hero-meta anim a5">
              <div><strong>{projects.length}+</strong><span>Featured projects</span></div>
              <div><strong>5</strong><span>Core platforms</span></div>
              <div><strong>24h</strong><span>Response time</span></div>
            </div>
          </div>
          <div className="hero-visual anim a3">
            <div className="browser">
              <div className="browser-bar"><i /><i /><i /></div>
              <div className="browser-img"><Image src="/images/hero-design.jpg" alt="Website design on a desktop monitor" fill priority sizes="(max-width: 900px) 100vw, 560px" /></div>
            </div>
            <div className="float-card f1">
              <span>Optimized for</span>
              <strong>Core Web Vitals</strong>
              <div className="bar"><i /></div>
            </div>
            <div className="float-card f2">
              <span>Built mobile-first</span>
              <strong>SEO-ready</strong>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-label="Platforms we work with">
        <div className="marquee-track">
          {[...platforms, ...platforms].map((p, i) => (
            <span key={i} className={i % 4 === 3 ? "s" : undefined}>{p}</span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section">
        <div className="container split">
          <div className="collage reveal left">
            <div className="img a"><Image src="/images/team-1.jpg" alt="Arrdas team collaborating on a project" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
            <div className="img b"><Image src="/images/team-2.jpg" alt="Developers working at their desks" fill sizes="(max-width: 900px) 60vw, 300px" /></div>
            <div className="badge-card"><strong>100%</strong><span>Code &amp; design ownership</span></div>
          </div>
          <div className="reveal right">
            <span className="eyebrow">About Arrdas LLC</span>
            <h2>We turn ideas into <span className="serif">user-friendly</span> digital products.</h2>
            <p className="lead-p">
              Arrdas LLC is a digital design and development company based in Sheridan, Wyoming. We combine
              strong design with technical skill to build custom websites, mobile apps, e-commerce platforms
              and software integrations.
            </p>
            <p style={{ marginTop: 14 }}>
              We work closely with every client from first idea to launch, with clear scopes, regular updates
              and a team that cares about quality and measurable results.
            </p>
            <ul className="checklist">
              <li>Clear, fixed-price proposals with no hidden fees</li>
              <li>Weekly progress updates and live staging previews</li>
              <li>Ongoing maintenance and growth support after launch</li>
            </ul>
            <Link href="/about" className="btn btn-outline" style={{ marginTop: 34 }}>More About Us <span className="arrow">→</span></Link>
          </div>
        </div>
        <div className="container" style={{ marginTop: 100 }}>
          <div className="stats reveal">
            <div className="stat"><strong><Counter to={projects.length} suffix="+" /></strong><span>Websites &amp; stores featured</span></div>
            <div className="stat"><strong><Counter to={6} /></strong><span>Core service lines</span></div>
            <div className="stat"><strong><Counter to={24} suffix="h" /></strong><span>Average response time</span></div>
            <div className="stat"><strong><Counter to={30} /></strong><span>Days of free support</span></div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section alt">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What We Do</span>
            <h2>Everything you need to <span className="serif">launch &amp; grow</span> online.</h2>
            <p>One partner for design, development, e-commerce and automation.</p>
          </div>
          <div className="grid grid-3">
            {services.map((s, i) => (
              <Link href={`/services#${s.slug}`} className={`svc-card reveal d${(i % 3) + 1}`} key={s.slug}>
                <div className="svc-img">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px" />
                  <span className="svc-num">0{i + 1}</span>
                </div>
                <div className="svc-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="svc-link">Learn more <span className="arrow">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Selected Work</span>
            <h2>Projects we&apos;re <span className="serif">proud</span> of.</h2>
            <p>Hover a project to scroll through the live site. Stores, websites and funnels on Shopify, WooCommerce, WordPress, GoHighLevel and custom stacks.</p>
          </div>
          <PortfolioGrid onlyFeatured showFilters={false} />
          <div style={{ textAlign: "center", marginTop: 56 }}>
            <Link href="/portfolio" className="btn btn-primary">View All {projects.length} Projects <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section dark">
        <div className="container process-grid">
          <div className="process-img reveal left">
            <Image src="/images/process.jpg" alt="Planning a website user flow on a whiteboard" fill sizes="(max-width: 900px) 100vw, 520px" />
          </div>
          <div className="reveal right">
            <span className="eyebrow">How We Work</span>
            <h2>A simple, <span className="serif">transparent</span> process.</h2>
            <div className="steps" style={{ marginTop: 30 }}>
              {steps.map(([t, d], i) => (
                <div className="step" key={t}>
                  <span className="n">0{i + 1}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="band">
        <div className="hero-bg"><Image src="/images/world.jpg" alt="" fill sizes="100vw" /></div>
        <div className="container">
          <div className="section-head left reveal" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Who We Serve</span>
            <h2>Trusted by businesses across <span className="serif">industries &amp; borders.</span></h2>
            <p>We partner with clients across the United States, Europe and Latin America.</p>
          </div>
          <div className="ind-grid reveal">
            {industries.map(([t, d]) => (
              <div className="ind" key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
