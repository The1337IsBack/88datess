import { motion } from "motion/react";
import { Mail, Send, ArrowLeft, Phone, MapPin } from "lucide-react";
import profileImage from "@/assets/profile.svg";

interface ContactScreenProps {
  onBack: () => void;
}

export function ContactScreen({ onBack }: ContactScreenProps) {
  return (
    <div className="h-full bg-gradient-to-b from-black via-gray-950 to-black overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-gray-800 z-10">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">Контакты</h1>
            <p className="text-gray-400 text-sm">Свяжитесь со мной</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-8 space-y-6">
        {/* Profile Summary */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-[#86764B] shadow-lg shadow-[#86764B]/50">
            <img 
              src={profileImage} 
              alt="Рукавишникова Мария" 
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Рукавишникова Мария
          </h2>
          <p className="text-gray-400">
            Product • Marketing • Communications
          </p>
          <div className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm font-medium">Открыта к предложениям</span>
          </div>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <h3 className="text-gray-400 text-sm font-semibold mb-4">Способы связи</h3>
          
          <a
            href="mailto:rukavmaria04@yandex.ru"
            className="block p-4 bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl hover:border-[#86764B]/50 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail size={20} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-gray-400 text-xs mb-1">Email</div>
                <div className="text-white font-medium">rukavmaria04@yandex.ru</div>
              </div>
              <Send size={16} className="text-gray-600 group-hover:text-[#86764B] transition-colors" />
            </div>
          </a>

          <a
            href="https://t.me/rumarie"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl hover:border-[#86764B]/50 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Send size={20} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-gray-400 text-xs mb-1">Telegram</div>
                <div className="text-white font-medium">@rumarie</div>
              </div>
              <Send size={16} className="text-gray-600 group-hover:text-[#86764B] transition-colors" />
            </div>
          </a>

          <div className="p-4 bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <Phone size={20} className="text-gray-400" />
              </div>
              <div className="flex-1">
                <div className="text-gray-400 text-xs mb-1">Телефон</div>
                <div className="text-white font-medium">+7 927 779 48 01</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Location & Availability */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <h3 className="text-gray-400 text-sm font-semibold mb-4">Дополнительная информация</h3>
          
          <div className="p-4 bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-gray-400" />
              </div>
              <div>
                <div className="text-gray-400 text-xs mb-1">Местоположение</div>
                <div className="text-white font-medium mb-2">Москва, Россия</div>
                <div className="text-gray-400 text-sm">Рассматриваю удалённую работу и гибридный формат</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-gray-900 to-black border border-yellow-500/30 rounded-2xl">
            <div className="text-center">
              <div className="text-yellow-500 font-semibold mb-1">Готовность к работе</div>
              <div className="text-gray-400 text-sm">Могу приступить через 2 недели</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="pt-4"
        >
          <a
            href="mailto:rukavmaria04@yandex.ru?subject=Предложение о сотрудничестве"
            className="block w-full py-4 bg-gradient-to-r from-[#86764B] to-[#86764B] rounded-2xl font-semibold text-white text-center hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-[#86764B]/30"
          >
            📩 Назначить интервью
          </a>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center pt-6 pb-8"
        >
          <p className="text-gray-500 text-sm italic">
            «Ищу долгосрочные отношения с интересным продуктом и командой, которая хочет менять мир к лучшему»
          </p>
        </motion.div>
      </div>
    </div>
  );
}