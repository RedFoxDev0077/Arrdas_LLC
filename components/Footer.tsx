import Link from "next/link";
import { fullAddress, legalLinks, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-big">
          <div>
            Let&apos;s build your next<br />
            <span className="serif grad-text">digital product.</span>
          </div>
          <Link href="/contact" className="btn btn-primary">Get a Free Quote <span className="arrow">→</span></Link>
        </div>
        <div className="footer-grid">
          <div>
            <Logo />
            <p>
              {site.name} designs and develops custom websites, mobile apps, e-commerce stores and software
              integrations for businesses worldwide, from concept to launch.
            </p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/pricing">Pricing &amp; FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              {legalLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{fullAddress}</li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {site.name}. All rights reserved. A Wyoming limited liability company.</span>
          <span>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-of-service">Terms</Link>
            <Link href="/refund-policy">Refunds</Link>
            <Link href="/cookie-policy">Cookies</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
