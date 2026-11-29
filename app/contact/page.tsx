import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact Arrdas LLC for a free project quote. Email ${site.email}, call ${site.phone}, or send us a message.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumb="Contact" title="Contact Us" subtitle="Tell us about your project. We reply within one business day." />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2>Let&apos;s talk about your project</h2>
            <p style={{ margin: "14px 0 30px" }}>
              Whether you need a new website, an online store, a mobile app or help with an existing
              project, we&apos;re happy to help. Consultations and quotes are free.
            </p>
            <div className="info-item"><div className="icon">📍</div><div><strong>Business Address</strong><span>{fullAddress}, {site.address.country}</span></div></div>
            <div className="info-item"><div className="icon">✉️</div><div><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></div></div>
            <div className="info-item"><div className="icon">📞</div><div><strong>Phone</strong><a href={`tel:${site.phoneHref}`}>{site.phone}</a></div></div>
            <div className="info-item"><div className="icon">🕘</div><div><strong>Business Hours</strong><span>{site.hours}</span></div></div>
          </div>
          <div className="card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
