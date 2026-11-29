"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

/**
 * 3D intro loader shown on the first page load only.
 * It fades out once the page has loaded (min 1.1s, max 3.5s). A pure-CSS
 * fallback also hides it after 4.5s in case JavaScript fails to run.
 */
export default function Preloader() {
  const [state, setState] = useState<"show" | "leaving" | "gone">("show");

  useEffect(() => {
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, 1100 - (performance.now() - start));
      setTimeout(() => {
        setState("leaving");
        setTimeout(() => setState("gone"), 800);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = setTimeout(finish, 3500);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(cap);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-loading", state === "show");
  }, [state]);

  if (state === "gone") return null;

  return (
    <div className={`preloader${state === "leaving" ? " leaving" : ""}`} aria-hidden="true">
      <div className="pl-scene">
        <div className="pl-ring r1" />
        <div className="pl-ring r2" />
        <div className="pl-ring r3" />
        <div className="pl-cube">
          <div className="pl-face front"><LogoMark size={120} /></div>
          <div className="pl-face back"><LogoMark size={120} /></div>
          <div className="pl-face right" />
          <div className="pl-face left" />
          <div className="pl-face top" />
          <div className="pl-face bottom" />
        </div>
        <div className="pl-shadow" />
      </div>
      <div className="pl-word">
        {"ARRDAS".split("").map((c, i) => (
          <span key={i} style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{c}</span>
        ))}
      </div>
      <div className="pl-bar"><i /></div>
    </div>
  );
}
