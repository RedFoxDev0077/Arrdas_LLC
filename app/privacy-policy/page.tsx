import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Arrdas LLC collects, uses, shares and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how {site.entity} (&quot;Arrdas,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
        collects, uses, discloses and protects personal information when you visit {site.url} (the
        &quot;Site&quot;), contact us, or use our services. By using the Site, you agree to this Policy.
      </p>

      <h2>1. Information We Collect</h2>
      <h3>Information you provide</h3>
      <ul>
        <li><strong>Contact &amp; inquiry data:</strong> name, email address, phone number, company name, project details and budget submitted through our forms, email or phone.</li>
        <li><strong>Client account &amp; project data:</strong> business information, content, logins and files you share with us to perform services.</li>
        <li><strong>Billing data:</strong> billing name, address and payment details. Card payments are processed by third-party payment processors. We do not store full card numbers.</li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>Device and browser type, IP address, approximate location, pages viewed, referring URLs and timestamps.</li>
        <li>Cookies and similar technologies, as described in our <Link href="/cookie-policy">Cookie Policy</Link>.</li>
      </ul>

      <h2>2. How We Use Information</h2>
      <ul>
        <li>To respond to inquiries, prepare proposals and provide our services;</li>
        <li>To send invoices, process payments and manage our client relationship;</li>
        <li>To operate, secure, maintain and improve the Site;</li>
        <li>To send service-related communications and, with your consent, marketing emails (you may unsubscribe at any time);</li>
        <li>To comply with legal obligations, resolve disputes and enforce our agreements.</li>
      </ul>

      <h2>3. Legal Bases (EEA/UK visitors)</h2>
      <p>We process personal data based on: performance of a contract, our legitimate interests (such as operating and improving our business), compliance with legal obligations, and your consent where required.</p>

      <h2>4. How We Share Information</h2>
      <p>We do <strong>not</strong> sell or rent your personal information. We share it only with:</p>
      <ul>
        <li><strong>Service providers</strong> who help us operate, such as hosting, email delivery, payment processing, analytics and project-management tools, under confidentiality obligations;</li>
        <li><strong>Professional advisers</strong> such as accountants and lawyers;</li>
        <li><strong>Authorities</strong> when required by law or to protect our rights, users or the public;</li>
        <li><strong>Business transfers</strong> in connection with a merger, acquisition or sale of assets.</li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>We keep personal information only as long as needed for the purposes described above. Inquiry data is typically retained for up to 24 months. Client and billing records are retained for up to 7 years for tax and accounting purposes.</p>

      <h2>6. Data Security</h2>
      <p>We use reasonable administrative, technical and physical safeguards, including HTTPS encryption, access controls and reputable infrastructure providers. No method of transmission over the internet is 100% secure, so we cannot guarantee absolute security.</p>

      <h2>7. Your Rights</h2>
      <p>Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to object to or restrict processing, and to withdraw consent. California residents have rights under the CCPA/CPRA, including the right to know, delete and correct, and the right not to be discriminated against for exercising these rights. We do not sell or share personal information for cross-context behavioral advertising.</p>
      <p>To exercise your rights, email <a href={`mailto:${site.email}`}>{site.email}</a>. We will verify your request and respond within the time required by law (typically 30–45 days).</p>

      <h2>8. International Transfers</h2>
      <p>We are based in the United States, and your information may be processed in the US or other countries. Where required, we use appropriate safeguards such as Standard Contractual Clauses.</p>

      <h2>9. Children&apos;s Privacy</h2>
      <p>Our Site and services are not directed to children under 16, and we do not knowingly collect their personal information. If you believe a child has provided us data, contact us and we will delete it.</p>

      <h2>10. Third-Party Links</h2>
      <p>The Site links to third-party websites, including client sites in our portfolio. We are not responsible for their privacy practices. Please review their policies.</p>

      <h2>11. Changes to This Policy</h2>
      <p>We may update this Policy from time to time. The updated version will be posted on this page with a new &quot;last updated&quot; date.</p>

      <h2>12. Contact Us</h2>
      <p>
        {site.name}<br />{fullAddress}, {site.address.country}<br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a><br />Phone: {site.phone}
      </p>
    </LegalPage>
  );
}
