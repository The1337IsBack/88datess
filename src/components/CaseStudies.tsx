import { caseStudies } from "../data/caseStudies";
import { CaseStudyCard } from "./CaseStudyCard";

export function CaseStudies() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl mb-4">Case Studies</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Explore my portfolio of UX design projects, each showcasing my process from 
          research and ideation to final implementation and measurable impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>
    </div>
  );
}
