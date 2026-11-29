import Link from "next/link";

export default function PageHero({ title, subtitle, crumb }: { title: string; subtitle?: string; crumb: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link> / {crumb}
        </div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
