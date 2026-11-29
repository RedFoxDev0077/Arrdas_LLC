import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio: Shopify, WooCommerce, WordPress & GoHighLevel Projects",
  description:
    "Explore Arrdas LLC's portfolio of Shopify stores, WooCommerce shops, WordPress websites, GoHighLevel funnels and SaaS/AI platform websites.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        crumb="Portfolio"
        image="/images/hero-design.jpg"
        title={<>Work that <span className="serif grad-text">speaks</span> for itself.</>}
        subtitle="E-commerce stores, business websites, lead-generation funnels and SaaS sites. Hover any project to scroll through the live page."
      />
      <section className="section">
        <div className="container">
          <PortfolioGrid />
        </div>
      </section>
      <Cta />
    </>
  );
}
