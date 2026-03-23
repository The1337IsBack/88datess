import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { CaseStudy } from "../data/caseStudies";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Link
      to={`/work/${study.id}`}
      className="group block"
    >
      <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] bg-gray-100">
        <ImageWithFallback
          src={study.imageUrl}
          alt={study.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>{study.category}</span>
          <span>•</span>
          <span>{study.year}</span>
        </div>
        <h3 className="text-xl font-semibold group-hover:text-gray-600 transition-colors">
          {study.title}
        </h3>
        <p className="text-gray-600">{study.subtitle}</p>
        <div className="inline-flex items-center gap-2 text-gray-900 group-hover:gap-3 transition-all">
          View case study
          <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}
