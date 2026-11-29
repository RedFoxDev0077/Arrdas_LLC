import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import Counter from "@/components/Counter";
import { fullAddress, site } from "@/lib/site";
import { projects } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arrdas LLC, a Wyoming-based digital design and development company building websites, apps and e-commerce for businesses worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        image="/images/team-3.jpg"
        title={<>The team behind your <span className="serif grad-text">next launch.</span></>}
        subtitle="A digital design and development company that turns business ideas into polished, user-friendly products."
      />

      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow">Who We Are</span>
            <h2>Design, engineering and <span className="serif">real results.</span></h2>
            <p className="lead-p">
              Arrdas LLC is a limited liability company registered in the State of Wyoming, USA, with our
              business address at {fullAddress}. We design and develop custom websites, mobile apps, e-commerce
              stores and software integrations for small businesses, growing brands and startups around the world.
            </p>
            <p style={{ marginTop: 14 }}>
              Our team of designers, developers and project managers works remotely. Every client works directly
              with us from the first consultation through launch and ongoing support. We keep the process simple:
              clear proposals, honest timelines and regular communication.
            </p>
          </div>
          <div className="collage reveal right">
            <div className="img a"><Image src="/images/meeting.jpg" alt="Client strategy meeting" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
            <div className="img b"><Image src="/images/team-2.jpg" alt="Developers at work" fill sizes="(max-width: 900px) 60vw, 300px" /></div>
            <div className="badge-card"><strong>Worldwide</strong><span>US · Europe · Latin America</span></div>
          </div>
        </div>
        <div className="container" style={{ marginTop: 100 }}>
          <div className="stats reveal">
            <div className="stat"><strong><Counter to={projects.length} suffix="+" /></strong><span>Featured projects</span></div>
            <div className="stat"><strong><Counter to={5} /></strong><span>Platforms mastered</span></div>
            <div className="stat"><strong><Counter to={24} suffix="h" /></strong><span>Response time</span></div>
            <div className="stat"><strong><Counter to={100} suffix="%" /></strong><span>Client ownership of work</span></div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How We Operate</span>
            <h2>Our business, <span className="serif">explained.</span></h2>
            <p>What we do, how we deliver it and how clients pay for it.</p>
          </div>
          <div className="grid grid-3">
            {[
              ["What we sell", "Professional services: website and app design and development, e-commerce store setup, UI/UX design, software integration, and monthly maintenance plans. We do not sell physical products."],
              ["How we deliver", "Every engagement starts with a written proposal that sets out the scope, timeline and price. Work is delivered digitally through staging links, file handover and deployment to your hosting."],
              ["How clients pay", "Clients pay by invoice in USD, usually 50% upfront and 50% at launch, or by milestone. Maintenance plans are billed monthly. Refunds follow our published Refund Policy."],
            ].map(([t, d], i) => (
              <div className={`card reveal d${i + 1}`} key={t} style={{ background: "rgba(255,255,255,.04)", borderColor: "rgba(255,255,255,.1)" }}>
                <span className="n">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="panel reveal left">
            <h3 style={{ fontSize: "1.6rem", position: "relative", zIndex: 1 }}>Company information</h3>
            <ul className="info-list">
              <li><span>Legal name</span>{site.name}</li>
              <li><span>Entity</span>Limited Liability Company (Wyoming)</li>
              <li><span>Address</span>{fullAddress}, {site.address.country}</li>
              <li><span>Email</span>{site.email}</li>
              <li><span>Phone</span>{site.phone}</li>
              <li><span>Hours</span>{site.hours}</li>
            </ul>
          </div>
          <div className="reveal right">
            <span className="eyebrow">Our Values</span>
            <h2>What <span className="serif">drives</span> us.</h2>
            <div className="steps" style={{ marginTop: 20 }}>
              {[
                ["Partnership", "We collaborate closely and treat every project like our own business."],
                ["Transparency", "Fixed quotes, clear timelines and honest communication, always."],
                ["Quality", "Clean code, careful design and thorough testing before launch."],
                ["Results", "We build to support your goals: leads, sales and growth."],
              ].map(([t, d], i) => (
                <div className="step" key={t} style={{ borderColor: "var(--line)" }}>
                  <span className="n" style={{ WebkitTextStroke: "1px var(--accent-2)" }}>0{i + 1}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
