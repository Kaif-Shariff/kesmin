import { Link, useParams } from "react-router-dom";
import Header from "@/components/Header";
import { caseStudies } from "@/lib/caseStudies";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return (
      <>
        <Header />
        <main className="page min-h-screen px-6 pb-16 pt-32">
          <h1 className="text-4xl font-bold tracking-tight">Case study not found</h1>
          <Link className="mt-6 inline-block underline underline-offset-4" to="/case-studies">See all case studies</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="page min-h-screen px-6 pb-16 pt-32">
        <h1 className="text-4xl font-bold tracking-tight">{study.name}: {study.title}</h1>
        <p className="mt-8 max-w-3xl leading-relaxed">{study.problem}</p>
        <p className="mt-4 max-w-3xl leading-relaxed">{study.solution}</p>
        <p className="mt-8 text-gray-600">Full case study coming soon.</p>
      </main>
    </>
  );
}
