"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            <a href={`mailto:${site.email}`}>{site.email}</a> &nbsp;·&nbsp; <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </span>
          <span>Sheridan, Wyoming · Serving clients worldwide</span>
        </div>
      </div>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container">
          <Logo />
          <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span /><span /><span />
          </button>
          <nav className={`nav${open ? " open" : ""}`} aria-label="Main navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary" onClick={() => setOpen(false)}>
              Start a Project <span className="arrow">→</span>
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
