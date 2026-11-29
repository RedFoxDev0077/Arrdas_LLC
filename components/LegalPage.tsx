import PageHero from "./PageHero";
import { site } from "@/lib/site";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero crumb={title} title={title} />
      <section className="section">
        <div className="container legal">
          <p className="updated">
            <strong>Effective date / last updated:</strong> {site.legalUpdated}
          </p>
          {children}
        </div>
      </section>
    </>
  );
}
