import Link from "next/link";

export default function Cta() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <h2>Ready to build something great?</h2>
            <p>Tell us about your project. We reply within one business day with a free estimate.</p>
          </div>
          <Link href="/contact" className="btn btn-primary">Start Your Project →</Link>
        </div>
      </div>
    </section>
  );
}
