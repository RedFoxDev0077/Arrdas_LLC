import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "Arrdas LLC's refund, cancellation and dispute policy for design, development and maintenance services.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicy() {
  return (
    <LegalPage title="Refund & Cancellation Policy">
      <p>
        {site.name} provides custom digital services. Because our work requires dedicated time and
        resources, refunds are handled as described below. This policy is part of our Terms of Service.
      </p>

      <h2>1. Project Deposits</h2>
      <table>
        <thead><tr><th>When you cancel</th><th>Refund</th></tr></thead>
        <tbody>
          <tr><td>Within 48 hours of payment and before any work has started</td><td>100% of the deposit</td></tr>
          <tr><td>After discovery/planning has started but before design delivery</td><td>50% of the deposit</td></tr>
          <tr><td>After first designs or development work has been delivered</td><td>Non-refundable. You may keep the work completed to date once it is paid for</td></tr>
        </tbody>
      </table>

      <h2>2. Milestone &amp; Final Payments</h2>
      <p>Payments for milestones that have been delivered and approved are non-refundable. If a project is cancelled mid-milestone, we will invoice or refund the difference based on the work completed, calculated pro rata against the Proposal.</p>

      <h2>3. Maintenance &amp; Monthly Plans</h2>
      <p>Monthly plans may be cancelled at any time with 30 days&apos; written notice to {site.email}. Service continues until the end of the paid period. Partial months are not refunded, except where required by law.</p>

      <h2>4. Third-Party Costs</h2>
      <p>Fees paid to third parties on your behalf are non-refundable by Arrdas. This includes domains, hosting, premium themes, plugins, apps, stock assets and platform subscriptions. These may be subject to the vendor&apos;s own refund policy.</p>

      <h2>5. Our Commitment</h2>
      <p>If we fail to deliver the agreed scope in the Proposal and cannot fix the issue within a reasonable time after written notice, you may be eligible for a full or partial refund for the undelivered portion.</p>

      <h2>6. How to Request a Refund or Cancel</h2>
      <p>Email <a href={`mailto:${site.email}`}>{site.email}</a> with your name, invoice number and the reason for your request. We will acknowledge your request within 2 business days and resolve it within 10 business days. Approved refunds are returned to the original payment method within 5–10 business days, depending on your bank.</p>

      <h2>7. Disputes</h2>
      <p>Please contact us first so we can resolve any billing concern quickly before you open a dispute or chargeback with your bank.</p>

      <h2>8. Contact</h2>
      <p>{site.name}, {fullAddress}, {site.address.country} · {site.phone}</p>
    </LegalPage>
  );
}
