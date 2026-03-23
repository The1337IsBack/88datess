import { useParams, Link } from "react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { caseStudies } from "../data/caseStudies";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CaseStudyDetail() {
  const { id } = useParams();
  const study = caseStudies.find((s) => s.id === id);

  if (!study) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl mb-4">Case Study Not Found</h1>
        <Link to="/work" className="text-gray-600 hover:text-gray-900">
          Back to all work
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft size={20} />
          Back to work
        </Link>

        <div className="max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <span>{study.category}</span>
            <span>•</span>
            <span>{study.year}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">{study.title}</h1>
          <p className="text-xl text-gray-600 mb-8">{study.subtitle}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-sm text-gray-600 mb-1">Role</div>
              <div className="font-semibold">{study.role}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Duration</div>
              <div className="font-semibold">{study.duration}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Year</div>
              <div className="font-semibold">{study.year}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Category</div>
              <div className="font-semibold">{study.category}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="w-full aspect-[21/9] bg-gray-100 mb-20">
        <ImageWithFallback
          src={study.imageUrl}
          alt={study.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="space-y-16">
          {/* Overview */}
          <section>
            <h2 className="text-2xl md:text-3xl mb-6">Overview</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {study.description}
            </p>
          </section>

          {/* Challenge */}
          <section>
            <h2 className="text-2xl md:text-3xl mb-6">The Challenge</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {study.challenge}
            </p>
          </section>

          {/* Solution */}
          <section>
            <h2 className="text-2xl md:text-3xl mb-6">The Solution</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {study.solution}
            </p>
          </section>

          {/* Impact */}
          <section>
            <h2 className="text-2xl md:text-3xl mb-6">Impact & Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {study.impact.map((item, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ExternalLink className="text-white" size={14} />
                    </div>
                    <p className="text-gray-900">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section>
            <h2 className="text-2xl md:text-3xl mb-6">Tools & Technologies</h2>
            <div className="flex flex-wrap gap-3">
              {study.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 bg-gray-100 rounded-full text-gray-900"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Next Project */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-gray-900 hover:gap-3 transition-all"
          >
            <ArrowLeft size={20} />
            View all projects
          </Link>
        </div>
      </div>
    </div>
  );
}
