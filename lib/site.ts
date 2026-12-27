// Edit these once; header, metadata and structured data all read from here.
export const site = {
  name: "Kesmin", // TODO: company name
  url: import.meta.env.VITE_SITE_URL ?? "https://www.example.com", // TODO: real domain
  title: "KESMIN | The Software Developer You Need",
  description:
    "Software development company building web and mobile applications for growing businesses.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Case Study", href: "#case-study" },
];

// To use a real logo, drop the file in /public and change `src` (keep width/height proportional).
export const brands = [
  { name: "Oracle", src: "/logos/oracle.svg", width: 197 },
  { name: "bunny.net", src: "/logos/bunny.svg", width: 158 },
  { name: "Bakalaa", src: "/logos/bakalaa.svg", width: 175 },
  { name: "Delhivery", src: "/logos/delhivery.svg", width: 216 },
  { name: "Amazon", src: "/logos/amazon.svg", width: 147 },
  { name: "Woo", src: "/logos/woo.svg", width: 123 },
];

export const ratings = [
  { name: "Clutch", src: "/ratings/clutch.svg", stars: 4 },
  { name: "Goodfirms", src: "/ratings/goodfirms.svg", stars: 4.5 },
  { name: "Google", src: "/ratings/google.svg", stars: 4 },
];

export const respectReducedMotion = false;

export const motionDisabled = () =>
  respectReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;