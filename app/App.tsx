import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import CaseStudyPage from "@/app/case-studies/[slug]/page";
import CaseStudiesPage from "@/app/case-studies/page";
import Home from "@/app/page";
import { caseStudies } from "@/lib/caseStudies";
import { site } from "@/lib/site";

function Metadata() {
  const { pathname } = useLocation();
  const study = caseStudies.find(({ slug }) => pathname === `/case-studies/${slug}`);
  const isCaseStudies = pathname === "/case-studies" || pathname.startsWith("/case-studies/");
  const title = study
    ? `${study.name}: ${study.title} | ${site.name}`
    : pathname === "/case-studies"
      ? `Case Studies | ${site.name}`
      : pathname === "/"
        ? site.title
        : `Page not found | ${site.name}`;
  const description = study?.solution ?? site.description;
  const canonical = `${site.url.replace(/\/$/, "")}${pathname}`;

  useEffect(() => {
    document.title = title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute("content", canonical);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", canonical);

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.append(robots);
    }
    robots.content = isCaseStudies ? "noindex, follow" : "index, follow";
  }, [canonical, description, isCaseStudies, title]);

  return null;
}

function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    description: site.description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Metadata />
      <StructuredData />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
        <Route
          path="*"
          element={
            <main className="page grid min-h-screen place-content-center gap-4 p-8 text-center">
              <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
