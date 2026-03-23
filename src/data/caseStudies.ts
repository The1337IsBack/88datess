export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  imageUrl: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string[];
  tools: string[];
  role: string;
  duration: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "healthconnect-app",
    title: "HealthConnect",
    subtitle: "Redesigning patient-doctor communication",
    category: "Healthcare",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3NDI3NTA1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A mobile app that bridges the gap between patients and healthcare providers, making medical consultations more accessible and efficient.",
    challenge: "Patients struggled to communicate with their doctors between appointments, leading to unnecessary emergency room visits and delayed care. The existing patient portal was confusing and rarely used.",
    solution: "I designed an intuitive mobile-first experience with secure messaging, appointment booking, and symptom tracking. The interface uses clear visual hierarchies and familiar patterns to reduce cognitive load for users of all ages.",
    impact: [
      "45% reduction in unnecessary ER visits",
      "87% user satisfaction rating",
      "3x increase in patient engagement",
      "Featured in HealthTech Magazine 2025"
    ],
    tools: ["Figma", "Miro", "UserTesting", "Principle"],
    role: "Lead UX Designer",
    duration: "6 months"
  },
  {
    id: "finflow-dashboard",
    title: "FinFlow",
    subtitle: "Simplifying financial management for SMBs",
    category: "Fintech",
    year: "2024",
    imageUrl: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwZGFzaGJvYXJkJTIwZGVzaWdufGVufDF8fHx8MTc3NDI3NTA1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A comprehensive financial dashboard that helps small and medium businesses manage their cash flow, invoicing, and expenses in one place.",
    challenge: "Small business owners were overwhelmed by complex financial software designed for enterprises. They needed actionable insights without the steep learning curve.",
    solution: "Created a clean, data-driven dashboard with progressive disclosure. Key metrics are surfaced immediately, while advanced features are easily accessible but not overwhelming. Implemented smart categorization and predictive analytics.",
    impact: [
      "60% faster invoice processing",
      "4.8/5 App Store rating",
      "10,000+ active businesses in first year",
      "Winner of Best Fintech UX Award 2024"
    ],
    tools: ["Figma", "Maze", "Hotjar", "After Effects"],
    role: "Senior UX/UI Designer",
    duration: "8 months"
  },
  {
    id: "shoplocal-platform",
    title: "ShopLocal",
    subtitle: "Connecting communities with local businesses",
    category: "E-commerce",
    year: "2024",
    imageUrl: "https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc3NDIwMzgxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "An e-commerce platform that makes it easy for consumers to discover and purchase from local independent businesses in their area.",
    challenge: "Local businesses struggled to compete with major e-commerce platforms. Customers wanted to support local but found the experience fragmented across multiple websites and social media.",
    solution: "Designed a unified marketplace with location-based discovery, curated collections, and seamless checkout. Emphasized storytelling to highlight the unique character of each business and their products.",
    impact: [
      "500+ local businesses onboarded",
      "92% customer retention rate",
      "$2M in sales for local businesses",
      "Featured in TechCrunch"
    ],
    tools: ["Figma", "Sketch", "InVision", "Google Analytics"],
    role: "UX Designer",
    duration: "5 months"
  },
  {
    id: "mindful-wellness",
    title: "Mindful",
    subtitle: "Mental wellness at your fingertips",
    category: "Mobile App",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzc0MjE2MzIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A meditation and mindfulness app designed to help users build consistent mental wellness habits through personalized content and gentle reminders.",
    challenge: "Existing meditation apps felt either too clinical or too mystical, alienating a broad audience. Users struggled to maintain consistent practice and often felt guilty when they missed sessions.",
    solution: "Created a warm, approachable interface with flexible session lengths and personalized recommendations. Removed guilt-inducing streaks and replaced them with gentle progress tracking. Emphasized accessibility with audio-first design.",
    impact: [
      "75% weekly active user rate",
      "Average 4.5 sessions per week per user",
      "200,000+ downloads in 6 months",
      "Apple App Store Featured App"
    ],
    tools: ["Figma", "ProtoPie", "Dovetail", "Adobe XD"],
    role: "Lead Product Designer",
    duration: "7 months"
  }
];
