import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Cta() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta reveal zoom">
          <div className="hero-bg"><Image src="/images/clients.jpg" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" /></div>
          <span className="eyebrow">Let&apos;s work together</span>
          <h2>
            Have an idea? Let&apos;s turn it into something <span className="serif">remarkable.</span>
          </h2>
          <p>Tell us about your project. We reply within one business day with a free consultation and estimate.</p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">Start Your Project <span className="arrow">→</span></Link>
            <a href={`tel:${site.phoneHref}`} className="btn btn-ghost">Call {site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
