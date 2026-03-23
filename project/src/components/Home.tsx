import { Link } from "react-router";
import { ArrowRight, Award, Users, Sparkles } from "lucide-react";
import { caseStudies } from "../data/caseStudies";
import { CaseStudyCard } from "./CaseStudyCard";

export function Home() {
  const featuredCaseStudies = caseStudies.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-2 bg-gray-100 rounded-full text-sm mb-6">
            UX Designer • San Francisco
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6">
            Creating digital experiences that users love
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
            I'm Alex Chen, a UX designer passionate about solving complex problems 
            with simple, elegant solutions. Currently designing at Scale AI.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              View my work
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
            >
              About me
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4">
              <Award className="text-white" size={24} />
            </div>
            <h3 className="text-3xl font-semibold mb-2">12+</h3>
            <p className="text-gray-600">Years of experience in UX design and product strategy</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-white" size={24} />
            </div>
            <h3 className="text-3xl font-semibold mb-2">50+</h3>
            <p className="text-gray-600">Projects delivered for startups and Fortune 500 companies</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="text-white" size={24} />
            </div>
            <h3 className="text-3xl font-semibold mb-2">5M+</h3>
            <p className="text-gray-600">Users impacted by products I've designed</p>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl mb-4">Featured work</h2>
            <p className="text-gray-600 max-w-2xl">
              A selection of recent projects showcasing my approach to user-centered design
            </p>
          </div>
          <Link
            to="/work"
            className="hidden md:inline-flex items-center gap-2 text-gray-900 hover:gap-3 transition-all"
          >
            View all projects
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCaseStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-gray-900"
          >
            View all projects
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 lg:p-16 text-white text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Let's work together</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            I'm currently available for freelance projects and full-time opportunities. 
            Let's create something amazing together.
          </p>
          <a
            href="mailto:hello@alexchen.design"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Get in touch
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
