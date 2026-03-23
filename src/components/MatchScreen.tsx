import { motion } from "motion/react";
import { Sparkles, Download, User, Mail } from "lucide-react";
import { useEffect, useState } from "react";

interface MatchScreenProps {
  onContactClick: () => void;
}

export function MatchScreen({ onContactClick }: MatchScreenProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  return (
    <div className="h-full bg-gradient-to-b from-black via-gray-950 to-black flex items-center justify-center p-8 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#86764B] rounded-full"
            initial={{ 
              x: Math.random() * 400, 
              y: Math.random() * 900,
              opacity: 0 
            }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.1,
              repeat: Infinity,
              repeatDelay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: show ? 1 : 0.8, opacity: show ? 1 : 0 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Match Animation */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-[#86764B] to-[#86764B] shadow-2xl shadow-[#86764B]/50 mb-6"
          >
            <Sparkles size={48} className="text-white" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold text-white mb-3"
          >
            It's a match ✨
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg"
          >
            Похоже, мы подходим друг другу
          </motion.p>
        </div>

        {/* Avatars */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-4 border-[#86764B] flex items-center justify-center">
            <User size={32} className="text-gray-400" />
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center shadow-lg shadow-[#86764B]/50">
            <Sparkles size={24} className="text-white" />
          </div>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-4 border-[#86764B] flex items-center justify-center">
            <Briefcase size={32} className="text-gray-400" />
          </div>
        </motion.div>

        {/* Compatibility Score */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.7, type: "spring" }}
          className="mb-8"
        >
          <div className="p-6 bg-gradient-to-br from-gray-900 to-black border border-[#86764B]/30 rounded-2xl text-center">
            <div className="text-[#86764B] text-5xl font-bold mb-2">92%</div>
            <div className="text-gray-400 text-sm">Совместимость</div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <button
            onClick={onContactClick}
            className="w-full py-4 bg-gradient-to-r from-[#86764B] to-[#86764B] rounded-2xl font-semibold text-white flex items-center justify-center gap-2 hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-[#86764B]/30"
          >
            <Mail size={20} />
            Связаться
          </button>

          <button
            onClick={() => window.print()}
            className="w-full py-4 bg-gray-900 border border-gray-700 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
          >
            <Download size={20} />
            Скачать CV
          </button>

          <button
            onClick={onContactClick}
            className="w-full py-4 bg-transparent border border-gray-700 rounded-2xl font-semibold text-gray-300 hover:border-gray-600 hover:text-white transition-colors"
          >
            Посмотреть полный профиль
          </button>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-sm">
            Не упустите возможность познакомиться ближе
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Briefcase({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}