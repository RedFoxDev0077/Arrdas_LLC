"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone:{" "}
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </span>
          <span>Sheridan, Wyoming · Serving clients worldwide</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container">
          <Logo />
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
          <nav className={`nav${open ? " open" : ""}`} aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary" onClick={() => setOpen(false)}>
              Get a Quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
