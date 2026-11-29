import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Arrdas LLC uses cookies and similar technologies on its website.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicy() {
  return (
    <LegalPage title="Cookie Policy">
      <p>This Cookie Policy explains how {site.name} uses cookies and similar technologies on {site.url}.</p>

      <h2>1. What Are Cookies?</h2>
      <p>Cookies are small text files stored on your device when you visit a website. They help the site work, remember your preferences, and show how the site is used.</p>

      <h2>2. Cookies We Use</h2>
      <table>
        <thead><tr><th>Type</th><th>Purpose</th><th>Consent needed</th></tr></thead>
        <tbody>
          <tr><td>Strictly necessary</td><td>Core site functions, security and remembering your cookie choice (stored in local storage).</td><td>No</td></tr>
          <tr><td>Analytics</td><td>Help us understand visits and improve the Site (for example, Google Analytics), using aggregated data.</td><td>Yes</td></tr>
          <tr><td>Marketing</td><td>We do not currently use advertising or retargeting cookies.</td><td>N/A</td></tr>
        </tbody>
      </table>

      <h2>3. Managing Cookies</h2>
      <p>When you first visit, a banner lets you accept all cookies or only essential ones. You can change your choice by clearing your browser&apos;s site data, and you can block or delete cookies in your browser settings. Blocking essential cookies may affect how the Site works.</p>

      <h2>4. Third-Party Services</h2>
      <p>Some features, such as fonts, analytics and portfolio site icons, may be loaded from third-party providers who may receive your IP address as part of normal web requests.</p>

      <h2>5. Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
