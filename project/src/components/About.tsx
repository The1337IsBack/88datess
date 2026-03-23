import { ArrowRight, Award, BookOpen, Heart, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Hi, I'm Alex
            </h1>
            <div className="space-y-4 text-lg text-gray-600">
              <p>
                I'm a UX designer with over 12 years of experience creating digital 
                products that people actually want to use. My journey began with a 
                degree in Cognitive Science, which gave me a deep understanding of how 
                people think and interact with technology.
              </p>
              <p>
                Currently, I'm designing AI-powered tools at Scale AI, helping shape 
                the future of how humans and machines work together. Previously, I've 
                worked with companies like Airbnb, Stripe, and various startups to 
                solve complex problems with elegant, user-centered solutions.
              </p>
              <p>
                What drives me is the opportunity to make technology more accessible 
                and delightful for everyone. I believe great design should be invisible—
                it just works, and it feels right.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1573495783078-30b34471804b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVWCUyMGRlc2lnbmVyJTIwd29tYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc0Mjc1MDUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Alex Chen workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gray-50 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-12 text-center">My Design Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Empathy First</h3>
              <p className="text-gray-600">
                I start every project by deeply understanding the people I'm designing 
                for. Their needs, frustrations, and goals drive every decision I make.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                <Lightbulb className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Simplicity is Key</h3>
              <p className="text-gray-600">
                The best solutions are often the simplest ones. I believe in removing 
                complexity and creating intuitive experiences that anyone can use.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                <BookOpen className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Data-Informed Design</h3>
              <p className="text-gray-600">
                I combine qualitative insights with quantitative data to validate 
                design decisions and continuously improve the user experience.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                <Award className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Collaborative Process</h3>
              <p className="text-gray-600">
                Great design happens when diverse perspectives come together. I work 
                closely with stakeholders, developers, and users throughout the process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl md:text-4xl mb-12">Skills & Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Design</h3>
            <ul className="space-y-2 text-gray-600">
              <li>User Research & Testing</li>
              <li>Information Architecture</li>
              <li>Wireframing & Prototyping</li>
              <li>Visual Design</li>
              <li>Design Systems</li>
              <li>Accessibility (WCAG)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Tools</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Figma (Advanced)</li>
              <li>Sketch</li>
              <li>Adobe Creative Suite</li>
              <li>Principle & ProtoPie</li>
              <li>Miro & FigJam</li>
              <li>HTML/CSS Basics</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Specialties</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Mobile App Design</li>
              <li>SaaS Products</li>
              <li>E-commerce</li>
              <li>Healthcare Tech</li>
              <li>Fintech</li>
              <li>AI/ML Interfaces</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl md:text-4xl mb-12">Experience</h2>
        <div className="space-y-8">
          <div className="border-l-2 border-gray-200 pl-6 pb-8">
            <div className="text-sm text-gray-600 mb-2">2024 - Present</div>
            <h3 className="text-xl font-semibold mb-2">Senior UX Designer</h3>
            <div className="text-gray-600 mb-3">Scale AI • San Francisco, CA</div>
            <p className="text-gray-600">
              Leading design for AI-powered data labeling tools, working with 
              cross-functional teams to create intuitive interfaces for complex ML workflows.
            </p>
          </div>
          <div className="border-l-2 border-gray-200 pl-6 pb-8">
            <div className="text-sm text-gray-600 mb-2">2021 - 2024</div>
            <h3 className="text-xl font-semibold mb-2">UX Designer</h3>
            <div className="text-gray-600 mb-3">Stripe • Remote</div>
            <p className="text-gray-600">
              Designed payment solutions for global businesses, focusing on simplifying 
              complex financial processes and improving conversion rates.
            </p>
          </div>
          <div className="border-l-2 border-gray-200 pl-6 pb-8">
            <div className="text-sm text-gray-600 mb-2">2018 - 2021</div>
            <h3 className="text-xl font-semibold mb-2">Product Designer</h3>
            <div className="text-gray-600 mb-3">Airbnb • San Francisco, CA</div>
            <p className="text-gray-600">
              Contributed to host and guest experiences, conducting user research and 
              designing features that increased booking confidence and satisfaction.
            </p>
          </div>
          <div className="border-l-2 border-gray-200 pl-6">
            <div className="text-sm text-gray-600 mb-2">2014 - 2018</div>
            <h3 className="text-xl font-semibold mb-2">UX Designer</h3>
            <div className="text-gray-600 mb-3">Various Startups • San Francisco, CA</div>
            <p className="text-gray-600">
              Worked with early-stage startups across healthcare, fintech, and consumer 
              tech, helping validate ideas and bring products from 0 to 1.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 lg:p-16 text-white text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Let's create something great</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. 
            Whether you have a question or just want to say hi, feel free to reach out!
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
