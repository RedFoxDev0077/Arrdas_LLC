export const site = {
  name: "Arrdas LLC",
  shortName: "Arrdas",
  url: "https://arrdasgroup.com",
  tagline: "Turning Your Business Ideas into Polished Digital Products",
  description:
    "Arrdas LLC is a digital design and development company building custom websites, mobile apps, e-commerce stores (Shopify, WooCommerce), WordPress sites, GoHighLevel funnels and software integrations for businesses worldwide.",
  email: "admin@arrdasgroup.com",
  phone: "339-228-4855",
  phoneHref: "+13392284855",
  address: {
    street: "30 N Gould ST STE N",
    city: "Sheridan",
    state: "WY",
    zip: "82801",
    country: "United States",
  },
  hours: "Monday – Friday, 9:00 AM – 6:00 PM (Mountain Time)",
  entity: "Arrdas LLC, a Wyoming limited liability company",
  legalUpdated: "November 28, 2026",
};

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/refund-policy", label: "Refund & Cancellation Policy" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];
