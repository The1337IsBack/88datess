import { motion, MotionValue, useTransform } from "motion/react";
import { Sparkles, Briefcase, Award, GraduationCap, Heart, Zap } from "lucide-react";
import profileImage from "@/assets/profile.svg";

interface ResumeCardProps {
  card: any;
  swipeDirection: MotionValue<number>;
}

export function ResumeCard({ card, swipeDirection }: ResumeCardProps) {
  const likeOpacity = useTransform(swipeDirection, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(swipeDirection, [-100, 0], [1, 0]);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-900 via-gray-900 to-black rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
      {/* Swipe Indicators */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-8 right-8 z-10 px-6 py-3 border-4 border-green-500 rounded-2xl rotate-12"
      >
        <span className="text-green-500 text-2xl font-bold">ИНТЕРЕСНО</span>
      </motion.div>
      <motion.div
        style={{ opacity: nopeOpacity }}
        className="absolute top-8 left-8 z-10 px-6 py-3 border-4 border-red-500 rounded-2xl -rotate-12"
      >
        <span className="text-red-500 text-2xl font-bold">ПРОПУСТИТЬ</span>
      </motion.div>

      {/* Card Content */}
      <div className="h-full overflow-y-auto p-8 custom-scrollbar">
        {card.type === "intro" && <IntroCard card={card} />}
        {card.type === "experience" && <ExperienceCard card={card} />}
        {card.type === "project" && <ProjectCard card={card} />}
        {card.type === "skills" && <SkillsCard card={card} />}
        {card.type === "achievements" && <AchievementsCard card={card} />}
        {card.type === "education" && <EducationCard card={card} />}
        {card.type === "personality" && <PersonalityCard card={card} />}
      </div>

      {/* Premium Glow Effect */}
      <div className="absolute inset-0 rounded-3xl pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1/3 bg-yellow-500/10 blur-3xl" />
      </div>
    </div>
  );
}

function IntroCard({ card }: any) {
  return (
    <div className="space-y-6">
      {/* Profile Photo */}
      <div className="flex justify-center mb-6">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#86764B] shadow-lg shadow-[#86764B]/50">
          <img 
            src={profileImage} 
            alt="Рукавишникова Мария" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-white mb-3 leading-tight">{card.title}</h2>
        <p className="text-gray-300 text-lg leading-relaxed italic">
          «{card.description}»
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-4">
        {card.content.highlights.map((highlight: string) => (
          <span
            key={highlight}
            className="px-4 py-2 bg-gradient-to-r from-[#86764B]/20 to-[#86764B]/20 border border-[#86764B]/30 rounded-full text-[#86764B] text-sm font-medium"
          >
            {highlight}
          </span>
        ))}
      </div>

      {/* Personal Info */}
      <div className="mt-8 pt-6 border-t border-gray-800 space-y-2">
        <p className="text-white font-semibold text-lg">Рукавишникова Мария</p>
        <p className="text-gray-400 text-sm">Возраст: 21 год</p>
        <p className="text-gray-400 text-sm">МГУ им. М. В. Ломоносова</p>
        <p className="text-gray-400 text-sm">Факультет: ВШБ</p>
      </div>
    </div>
  );
}

function ExperienceCard({ card }: any) {
  return (
    <div className="space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center shadow-lg shadow-[#86764B]/30">
        <Briefcase size={28} className="text-white" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-2">{card.title}</h2>
        <p className="text-[#86764B] text-lg mb-4">{card.subtitle}</p>
        <p className="text-gray-300 leading-relaxed italic mb-6">
          «{card.description}»
        </p>
      </div>

      <div className="space-y-3">
        {card.content.points.map((point: string, index: number) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#86764B] mt-2.5 flex-shrink-0" />
            <p className="text-gray-300">{point}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ card }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Zap size={28} className="text-white" />
        </div>
        {card.isSuperLike && (
          <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full">
            <span className="text-blue-400 text-xs font-medium">★ СУПЕР ПРОЕКТ</span>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-2">{card.title}</h2>
        <p className="text-[#86764B] text-lg mb-4">{card.subtitle}</p>
        <p className="text-gray-300 leading-relaxed italic mb-6">
          «{card.description}»
        </p>
      </div>

      <div className="space-y-3">
        {card.content.points.map((point: string, index: number) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#86764B] mt-2.5 flex-shrink-0" />
            <p className="text-gray-300">{point}</p>
          </div>
        ))}
      </div>

      {card.content.tag && (
        <div className="pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#86764B]/20 to-[#86764B]/20 border border-[#86764B]/30 rounded-full">
            <span className="text-[#86764B] text-sm font-medium">{card.content.tag}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function SkillsCard({ card }: any) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center shadow-lg shadow-[#86764B]/30">
          <Award size={28} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">{card.title}</h2>
      </div>

      <div className="space-y-6">
        {/* Hard Skills */}
        <div>
          <h3 className="text-[#86764B] font-semibold mb-3">{card.content.hardSkills.title}</h3>
          <div className="space-y-2">
            {card.content.hardSkills.items.map((skill: string) => (
              <div key={skill} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#86764B] mt-2.5 flex-shrink-0" />
                <p className="text-gray-300 text-sm">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h3 className="text-[#86764B] font-semibold mb-3">{card.content.tools.title}</h3>
          <div className="space-y-2">
            {card.content.tools.items.map((tool: string) => (
              <div key={tool} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#86764B] mt-2.5 flex-shrink-0" />
                <p className="text-gray-300 text-sm">{tool}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-[#86764B] font-semibold mb-3">{card.content.softSkills.title}</h3>
          <div className="flex flex-wrap gap-2">
            {card.content.softSkills.items.map((skill: string) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-full text-gray-300 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AchievementsCard({ card }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center shadow-lg shadow-[#86764B]/30">
          <Award size={28} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">{card.title}</h2>
      </div>

      <div className="space-y-4">
        {card.content.items.map((item: string, index: number) => (
          <div
            key={index}
            className="p-4 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl"
          >
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#86764B]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#86764B] text-sm font-bold">{index + 1}</span>
              </div>
              <p className="text-gray-300">{item}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationCard({ card }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center shadow-lg shadow-[#86764B]/30">
          <GraduationCap size={28} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">{card.title}</h2>
      </div>

      {/* Main Education */}
      <div className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 border border-[#86764B]/30 rounded-2xl">
        <h3 className="text-[#86764B] font-semibold text-lg mb-2">
          {card.content.main.institution}
        </h3>
        <p className="text-white mb-1">{card.content.main.program}</p>
        <p className="text-gray-400 text-sm">{card.content.main.years}</p>
      </div>

      {/* Additional Education */}
      <div>
        <h3 className="text-gray-400 text-sm font-semibold mb-3">Дополнительное образование</h3>
        <div className="space-y-2">
          {card.content.additional.map((item: string) => (
            <div key={item} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#86764B] mt-2.5 flex-shrink-0" />
              <p className="text-gray-300 text-sm">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PersonalityCard({ card }: any) {
  return (
    <div className="space-y-6">
      {/* Profile Photo */}
      <div className="flex justify-center mb-4">
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#86764B] shadow-lg shadow-[#86764B]/50">
          <img 
            src={profileImage} 
            alt="Рукавишникова Мария" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-4">{card.title}</h2>
        <p className="text-gray-300 text-lg leading-relaxed italic">
          «{card.description}»
        </p>
      </div>

      <div className="flex flex-wrap gap-3 pt-4">
        {card.content.traits.map((trait: string) => (
          <span
            key={trait}
            className="px-4 py-2.5 bg-gradient-to-r from-[#86764B]/20 to-[#86764B]/20 border border-[#86764B]/30 rounded-full text-[#86764B] font-medium"
          >
            {trait}
          </span>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-800 text-center">
        <p className="text-gray-400 text-sm mb-2">Готова к новым вызовам</p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-400 text-sm font-medium">Открыта к предложениям</span>
        </div>
      </div>
    </div>
  );
}