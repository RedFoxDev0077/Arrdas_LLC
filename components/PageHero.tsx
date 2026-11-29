import Image from "next/image";
import Link from "next/link";

export default function PageHero({ title, subtitle, crumb, image = "/images/office.jpg" }: { title: React.ReactNode; subtitle?: string; crumb: string; image?: string }) {
  return (
    <section className="page-hero">
      <div className="hero-bg"><Image src={image} alt="" fill priority sizes="100vw" /></div>
      <div className="grid-lines" />
      <div className="container">
        <div className="breadcrumb reveal in"><Link href="/">Home</Link> &nbsp;/&nbsp; {crumb}</div>
        <h1 className="reveal in">{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
