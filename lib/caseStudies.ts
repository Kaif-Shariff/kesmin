export type CaseStudy = {
  slug: string; // page address: /case-studies/<slug>
  name: string;
  title: string;
  problem: string;
  solution: string;
  impact?: { value: string; label: string }; // only add real, verifiable results
  tags: string[];
  image: string; // phone screenshot in /public, 390x844 shape
};

// The first three appear on the home page.
export const caseStudies: CaseStudy[] = [
  {
    slug: "bakalaa-food-and-grocery-delivery-app",
    name: "Bakalaa",
    title: "Food delivery and quick commerce in one app",
    problem: "Ordering a restaurant meal and buying groceries usually means switching between two separate apps.",
    solution: "We built a single ecommerce app that brings restaurant ordering and quick commerce together.",
    impact: { value: "10K+", label: "downloads on Google Play" },
    tags: ["Food delivery", "Quick commerce", "Ecommerce"],
    image: "/screens/screen-2.svg",
  },
  {
    slug: "shipdaak-logistics-aggregator-app",
    name: "ShipDaak",
    title: "Courier rate comparison for online sellers",
    problem: "Sellers need the right price for each shipment, but checking courier services one by one is slow.",
    solution: "We built a logistics aggregator where sellers compare and negotiate prices across couriers such as Blue Dart, ATS and Delhivery.",
    // impact: { value: "", label: "" },
    tags: ["Logistics", "Aggregator", "Price comparison"],
    image: "/screens/shipdaak.svg",
  },
  {
    slug: "ott-entertainment-app",
    name: "OTT App", // TODO: real app name
    title: "An entertainment app for time to yourself",
    problem: "People want an easy way to relax and enjoy entertainment on their own.",
    solution: "We built an OTT app that lets them do that from their phone, whenever they have time alone.",
    // impact: { value: "", label: "" },
    tags: ["OTT", "Entertainment", "Streaming"],
    image: "/screens/ott.svg",
  },
];
