"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "arrdas-cookie-consent";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setShow(true);
  }, []);

  const choose = (value: "accepted" | "essential") => {
    localStorage.setItem(KEY, value);
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="cookie-banner" style={{ display: "block" }} role="dialog" aria-label="Cookie consent">
      <p>
        We use essential cookies to make this site work and, with your consent, analytics cookies to
        understand how it is used. See our <Link href="/cookie-policy">Cookie Policy</Link>.
      </p>
      <div className="actions">
        <button className="btn btn-primary" onClick={() => choose("accepted")}>Accept all</button>
        <button className="btn btn-outline" onClick={() => choose("essential")}>Essential only</button>
      </div>
    </div>
  );
}
