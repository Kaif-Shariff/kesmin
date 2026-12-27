import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { caseStudies } from "@/lib/caseStudies";

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main className="page min-h-screen px-6 pb-16 pt-32">
        <h1 className="text-4xl font-bold tracking-tight">Case Studies</h1>
        <ul className="mt-8 space-y-3">
          {caseStudies.map((s) => (
            <li key={s.slug}>
              <Link className="underline decoration-gray-400 underline-offset-4 hover:decoration-current" to={`/case-studies/${s.slug}`}>{s.name}: {s.title}</Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
