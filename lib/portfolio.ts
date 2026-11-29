export type Category = "shopify" | "woocommerce" | "wordpress" | "gohighlevel" | "saas";

export const categories: { key: Category; label: string; thumb: string }[] = [
  { key: "shopify", label: "Shopify", thumb: "thumb-shopify" },
  { key: "woocommerce", label: "WooCommerce", thumb: "thumb-woo" },
  { key: "wordpress", label: "WordPress", thumb: "thumb-wp" },
  { key: "gohighlevel", label: "GoHighLevel", thumb: "thumb-ghl" },
  { key: "saas", label: "SaaS & AI Platforms", thumb: "thumb-saas" },
];

export type Project = { name: string; url: string; category: Category; summary: string };

/**
 * Domains hidden from the public portfolio. As of Nov 2026 these URLs did not show the client's site:
 * - hartzlerfamilydairy.com was serving casino spam (looks compromised)
 * - missboon.com was a parked "domain for sale" page
 * Remove a domain from this list once its site is back online.
 */
const hidden = new Set(["hartzlerfamilydairy.com", "missboon.com"]);

/** Sites without a usable screenshot (blocked bots, endless loaders, or unreachable). They get a branded card. */
export const noShot = new Set(["cipherskincare.com", "darwinai.co", "landyachtz.com", "pichiavo.com", "steffiedeleeuw.nl", "airmoto.co", "fabbrica.dk"]);

const allProjects: Project[] = [
  // Shopify
  { name: "Mollyjogger", url: "https://mollyjogger.com", category: "shopify", summary: "Outdoor apparel and goods brand storefront with a story-driven catalog." },
  { name: "Deny Designs", url: "https://denydesigns.com", category: "shopify", summary: "Artist-designed home décor store with a large, filterable product catalog." },
  { name: "Dowse Design", url: "https://dowsedesign.co.uk/", category: "shopify", summary: "UK homeware and lighting brand with clean product presentation." },
  { name: "Miss Boon", url: "https://missboon.com", category: "shopify", summary: "Statement furniture and interiors store with an editorial look." },
  { name: "The Citizenry", url: "https://www.the-citizenry.com", category: "shopify", summary: "Handcrafted home goods brand with rich collections and storytelling." },
  { name: "Horne", url: "https://shophorne.com", category: "shopify", summary: "Modern design retailer for furniture, lighting and accessories." },
  { name: "Poplar Forest Nursery", url: "https://poplarforestnursery.com", category: "shopify", summary: "Plant nursery store with seasonal inventory and local ordering." },
  { name: "Airmoto", url: "https://airmoto.co/", category: "shopify", summary: "Product launch store for a portable tire inflator with a conversion-focused layout." },
  // WooCommerce
  { name: "Nalgene", url: "https://nalgene.com", category: "woocommerce", summary: "Large catalog for reusable bottles with product variations and customization." },
  { name: "Bonsoy", url: "https://bonsoy.com", category: "woocommerce", summary: "Plant-milk brand site combining product info, recipes and store locator." },
  { name: "TruFru", url: "https://trufru.com", category: "woocommerce", summary: "Snack brand e-commerce with bright product pages and retail finder." },
  { name: "Landyachtz", url: "https://landyachtz.com", category: "woocommerce", summary: "Skateboard and longboard brand store with detailed product specs." },
  { name: "NutriBullet", url: "https://nutribullet.com", category: "woocommerce", summary: "Kitchen appliance brand with product comparisons, recipes and support." },
  { name: "Cipher Skincare", url: "https://cipherskincare.com", category: "woocommerce", summary: "Skincare store with routine-based product discovery." },
  { name: "Bird Buddy", url: "https://mybirdbuddy.com", category: "woocommerce", summary: "Smart bird feeder brand with subscriptions and accessory upsells." },
  { name: "Kinfolk", url: "https://kinfolk.com", category: "woocommerce", summary: "Lifestyle magazine with online shop, subscriptions and editorial content." },
  // WordPress
  { name: "La Manna Bakery", url: "https://lamannabakery.com", category: "wordpress", summary: "Local bakery website with menus, ordering info and locations." },
  { name: "Hartzler Family Dairy", url: "https://hartzlerfamilydairy.com", category: "wordpress", summary: "Family dairy farm site with products, store hours and farm story." },
  { name: "Timberyard", url: "https://timberyard.co/", category: "wordpress", summary: "Restaurant website with reservations, menus and events." },
  { name: "Fabbrica", url: "https://fabbrica.dk/", category: "wordpress", summary: "Danish restaurant brand site with bold visuals and booking." },
  { name: "Bi-Rite Market", url: "https://biritemarket.com", category: "wordpress", summary: "Neighborhood grocery and creamery site with locations and catering." },
  { name: "Pichiavo", url: "https://pichiavo.com/", category: "wordpress", summary: "Artist duo portfolio showcasing large-scale murals and exhibitions." },
  { name: "Steffie de Leeuw", url: "https://steffiedeleeuw.nl/", category: "wordpress", summary: "Creative portfolio website with a minimal, image-first layout." },
  { name: "Noma", url: "https://noma.dk", category: "wordpress", summary: "Restaurant site with immersive visuals, seasons and reservations." },
  // GoHighLevel
  { name: "Campbell Dermatology", url: "https://campbellderm.com/", category: "gohighlevel", summary: "Dermatology clinic site with appointment booking and lead capture." },
  { name: "Work With Emerald", url: "https://workwithemerald.com/", category: "gohighlevel", summary: "Coaching funnel with opt-ins, calendar booking and email automation." },
  { name: "Cassia Elegant Spa", url: "https://cassiaelegantspa.com/", category: "gohighlevel", summary: "Spa website with service menu, online booking and follow-up automations." },
  { name: "Floor Daddy", url: "https://floordaddy.com/", category: "gohighlevel", summary: "Flooring contractor site with quote requests and CRM pipeline." },
  { name: "303 Roofer", url: "https://303roofer.com/", category: "gohighlevel", summary: "Roofing company lead-generation site with estimate forms." },
  { name: "XP Construction Corp", url: "http://xpconstructioncorp.com/", category: "gohighlevel", summary: "Construction company site with services, projects and lead capture." },
  // SaaS & AI
  { name: "Vambe", url: "https://vambe.ai/", category: "saas", summary: "AI sales-agent platform marketing site with product tours and demos." },
  { name: "Leadsales", url: "https://leadsales.io/", category: "saas", summary: "WhatsApp CRM SaaS website with pricing, features and sign-up flow." },
  { name: "DarwinAI", url: "https://www.darwinai.co/", category: "saas", summary: "Conversational AI platform site focused on demo bookings." },
  { name: "Cloudia", url: "https://cloudia.com.br/", category: "saas", summary: "Healthcare AI assistant SaaS website for clinics." },
  { name: "Radar", url: "https://www.radar.com/", category: "saas", summary: "Location infrastructure platform with docs-driven product pages." },
  { name: "SimpliRoute", url: "https://simpliroute.com/", category: "saas", summary: "Route optimization SaaS site with industry pages and demo funnels." },
];

export const domainOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const projects = allProjects.filter((p) => !hidden.has(domainOf(p.url)));

export const hasShot = (url: string) => !noShot.has(domainOf(url));

/** Local screenshot path (generated into /public/portfolio). */
export const shotOf = (url: string) =>
  `/portfolio/${url.replace(/^https?:\/\//, "").replace(/\/+$/, "").replace(/^www\./, "").replace(/\./g, "-")}.jpg`;

/** Mixed selection shown on the home page. */
const featuredDomains = ["denydesigns.com", "mybirdbuddy.com", "noma.dk", "floordaddy.com", "dowsedesign.co.uk", "radar.com"];
export const featured = featuredDomains.map((d) => projects.find((p) => domainOf(p.url) === d)!).filter(Boolean);
