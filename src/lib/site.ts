/**
 * Company details shown across the site.
 *
 * Anything in [square brackets] is a placeholder that must be confirmed
 * before launch. Search the codebase for "[" + "CONFIRM" to find them all.
 */

/** The public address of the website. Every link (emails, sitemap, canonical, sharing) uses it. */
export const PRODUCTION_URL = "https://www.mindsofttechsolution.com";

function resolveSiteUrl() {
  // The live site always links to the main domain, never to the *.vercel.app address.
  const env = process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.VERCEL_ENV;
  if (env === "production") return PRODUCTION_URL;
  // Local development and preview deployments link to themselves.
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
}

export const site = {
  name: "Mindsoft Tech Solutions",
  shortName: "Mindsoft",
  tagline: "Websites, web apps and custom software for growing businesses.",
  description:
    "Mindsoft Tech Solutions is a remote-first IT services company in Pune, Maharashtra, India. We design, build and maintain websites, web applications and business software.",
  url: resolveSiteUrl(),
  location: "Pune, Maharashtra, India",
  // --- Contact details ---
  email: "contact@mindsofttechsolution.com",
  phone: "+91 98343 87807",
  whatsapp: "919834387807", // digits only with country code, e.g. "919800000000". Empty hides WhatsApp links.
  bookingUrl: "", // e.g. a Calendly link. Empty sends visitors to /quote instead.
  responseTime: "1 business day",
  social: {
    linkedin: "",
    instagram: "",
    github: "",
  },
} as const;

/** Current month in India, e.g. "December 2026" — used by the "Now taking new projects" badge. */
export function currentMonthLabel() {
  return new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
}

export function whatsappLink(message = "Hi Mindsoft, I'd like to discuss a project.") {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Why us", href: "/why-choose-us" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Our process", href: "/process" },
  { label: "Why choose us", href: "/why-choose-us" },
  { label: "Technologies", href: "/technologies" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Internships", href: "/careers/internships" },
  { label: "Insights", href: "/blog" },
] as const;
