import type { Metadata } from "next";
import Image from "next/image";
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
      <PageHero
        crumb="Contact"
        image="/images/office-hall.jpg"
        title={<>Let&apos;s start a <span className="serif grad-text">conversation.</span></>}
        subtitle="Tell us about your project. We reply within one business day."
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="reveal left">
            <div className="contact-img">
              <Image src="/images/clients.jpg" alt="Arrdas team celebrating a successful project" fill sizes="(max-width: 900px) 100vw, 560px" />
            </div>
            <span className="eyebrow">Get in touch</span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}>We&apos;d love to hear about your project.</h2>
            <p style={{ margin: "14px 0 28px" }}>
              Whether you need a new website, an online store, a mobile app or help with an existing project,
              we&apos;re happy to help. Consultations and quotes are free.
            </p>
            <ul className="contact-list">
              <li><span>Address</span><div>{fullAddress}, {site.address.country}</div></li>
              <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span>Phone</span><a href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
              <li><span>Hours</span><div>{site.hours}</div></li>
            </ul>
          </div>
          <div className="form-card reveal right">
            <h3>Request a free quote</h3>
            <p>Fill in the form and our team will get back to you within one business day.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
