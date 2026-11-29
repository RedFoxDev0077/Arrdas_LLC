import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions governing use of the Arrdas LLC website and our design and development services.",
  alternates: { canonical: "/terms-of-service" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your use of {site.url} (the &quot;Site&quot;) and the
        services provided by {site.entity} (&quot;Arrdas,&quot; &quot;we,&quot; &quot;us&quot;). By using the Site or
        engaging our services, you (&quot;Client&quot; or &quot;you&quot;) agree to these Terms.
      </p>

      <h2>1. Services</h2>
      <p>Arrdas provides digital services including website and web-application development, mobile app development, e-commerce store development (such as Shopify and WooCommerce), UI/UX design, GoHighLevel funnel and automation setup, software and API integration, and website maintenance. The specific deliverables, timeline and fees for each project are set out in a written proposal, quote or statement of work (&quot;Proposal&quot;). If a Proposal conflicts with these Terms, the Proposal controls.</p>

      <h2>2. Quotes, Fees &amp; Payment</h2>
      <ul>
        <li>Prices on the Site are starting prices. Final pricing is set in your approved Proposal. All amounts are in US dollars.</li>
        <li>Unless stated otherwise, project fees are payable 50% upfront (deposit) and 50% upon completion, before launch or file handover. Larger projects may be billed by milestone.</li>
        <li>Maintenance plans are billed monthly in advance and renew automatically until cancelled.</li>
        <li>Invoices are due within 7 days. Late payments may pause work. Overdue balances may incur a late fee of 1.5% per month or the maximum allowed by law.</li>
        <li>Fees exclude third-party costs such as domains, hosting, premium themes, plugins, apps, stock assets and platform subscriptions, which are paid by the Client unless stated otherwise.</li>
      </ul>

      <h2>3. Client Responsibilities</h2>
      <p>You agree to provide timely feedback, content, approvals and access needed to complete the project. You confirm that all materials you provide (text, images, logos, trademarks) are owned by you or licensed for use, and do not infringe third-party rights or violate any law. Delays caused by missing materials may extend timelines.</p>

      <h2>4. Revisions &amp; Change Requests</h2>
      <p>Each Proposal includes a set number of revision rounds. Work outside the agreed scope is a change request and will be quoted separately before it is performed.</p>

      <h2>5. Intellectual Property</h2>
      <p>Once you have paid in full, you own the final custom deliverables created specifically for you. Arrdas keeps ownership of its pre-existing tools, code libraries and know-how, and grants you a perpetual, non-exclusive license to use them as part of your deliverables. Third-party components (themes, plugins, fonts, stock photos) remain subject to their own licenses. Unless you ask us in writing not to, we may display completed work in our portfolio and marketing.</p>

      <h2>6. Confidentiality</h2>
      <p>Both parties agree to keep confidential any non-public business information received from the other and to use it only to perform the project.</p>

      <h2>7. Warranties &amp; Support</h2>
      <p>We will perform services in a professional manner consistent with industry standards. We fix bugs reported within 30 days of launch at no charge. Except as stated here, services and the Site are provided &quot;as is&quot; and we disclaim all other warranties, express or implied, including merchantability and fitness for a particular purpose. We do not guarantee specific business results such as search rankings, traffic or sales.</p>

      <h2>8. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, Arrdas is not liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue or data. Our total liability for any claim is limited to the amount you paid us for the specific services that gave rise to the claim in the 6 months before the claim.</p>

      <h2>9. Indemnification</h2>
      <p>You agree to indemnify and hold Arrdas harmless from claims arising from content or materials you provide, your use of the deliverables, or your breach of these Terms.</p>

      <h2>10. Cancellation &amp; Termination</h2>
      <p>Either party may end a project with written notice. Fees for work performed up to termination are payable. Refunds are handled under our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>. We may suspend services for non-payment or breach of these Terms.</p>

      <h2>11. Acceptable Use of the Site</h2>
      <p>You agree not to misuse the Site. This includes attempting unauthorized access, sending spam through our forms, uploading malicious code, or using the Site for unlawful purposes. We do not build websites for illegal products or services.</p>

      <h2>12. Third-Party Links &amp; Portfolio</h2>
      <p>Our portfolio links to third-party websites. Those sites are owned and operated by their respective owners, who are responsible for their content, products and policies.</p>

      <h2>13. Governing Law &amp; Disputes</h2>
      <p>These Terms are governed by the laws of the State of Wyoming, USA, without regard to conflict-of-law rules. The parties will first try to resolve any dispute in good faith. Any unresolved dispute will be brought exclusively in the state or federal courts located in Sheridan County, Wyoming.</p>

      <h2>14. Changes</h2>
      <p>We may update these Terms from time to time. The version posted on this page applies to new engagements from its effective date.</p>

      <h2>15. Contact</h2>
      <p>{site.name}, {fullAddress}, {site.address.country} · <a href={`mailto:${site.email}`}>{site.email}</a> · {site.phone}</p>
    </LegalPage>
  );
}
