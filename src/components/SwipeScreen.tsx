import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "motion/react";
import { Heart, X, Star } from "lucide-react";
import { resumeCards } from "../data/resumeCards";
import { ResumeCard } from "./ResumeCard";

interface SwipeScreenProps {
  onMatch: (likedCards: number[]) => void;
}

export function SwipeScreen({ onMatch }: SwipeScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCards, setLikedCards] = useState<number[]>([]);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  
  const currentCard = resumeCards[currentIndex];
  const progress = currentIndex + 1;
  const total = resumeCards.length;

  const handleSwipe = (dir: "left" | "right") => {
    setDirection(dir);
    
    if (dir === "right") {
      const newLiked = [...likedCards, currentCard.id];
      setLikedCards(newLiked);
      
      setTimeout(() => {
        if (currentIndex === resumeCards.length - 1) {
          onMatch(newLiked);
        }
      }, 300);
    }

    setTimeout(() => {
      if (currentIndex < resumeCards.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setDirection(null);
      } else {
        onMatch(likedCards);
      }
    }, 300);
  };

  const handleSuperLike = () => {
    handleSwipe("right");
  };

  if (!currentCard) return null;

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-black via-gray-950 to-black">
      {/* Header */}
      <div className="pt-12 pb-6 px-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">
            <span className="text-white">88</span>
            <span className="text-[#86764B]">dates</span>
          </h1>
          <div className="text-gray-400 text-sm">
            {progress}/{total}
          </div>
        </div>
        <p className="text-gray-400 text-sm">ищу долгосрочные отношения с продуктом</p>
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-6">
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#86764B] to-[#86764B]"
            initial={{ width: 0 }}
            animate={{ width: `${(progress / total) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Card Stack */}
      <div className="flex-1 px-6 pb-32 relative">
        <div className="relative h-full">
          {/* Next card (background) */}
          {currentIndex < resumeCards.length - 1 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="w-full h-full max-h-[580px] bg-gradient-to-br from-gray-900 to-gray-950 rounded-3xl opacity-50 scale-95"
                style={{ transform: "translateY(20px)" }}
              />
            </div>
          )}

          {/* Current card */}
          <div className="absolute inset-0 flex items-center justify-center">
            <SwipeableCard
              card={currentCard}
              onSwipe={handleSwipe}
              direction={direction}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-8 left-0 right-0 px-6">
        <div className="flex items-center justify-center gap-6">
          {/* Skip Button */}
          <button
            onClick={() => handleSwipe("left")}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
          >
            <X size={28} className="text-red-400" />
          </button>

          {/* Super Like Button */}
          {currentCard.isSuperLike && (
            <button
              onClick={handleSuperLike}
              className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center hover:scale-110 transition-transform active:scale-95 shadow-lg shadow-blue-500/50"
            >
              <Star size={24} className="text-white fill-white" />
            </button>
          )}

          {/* Like Button */}
          <button
            onClick={() => handleSwipe("right")}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#86764B] to-[#86764B] flex items-center justify-center hover:scale-110 transition-transform active:scale-95 shadow-lg shadow-[#86764B]/50"
          >
            <Heart size={28} className="text-white" />
          </button>
        </div>
        
        {/* Compatibility Score */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-full border border-[#86764B]/30">
            <div className="w-2 h-2 bg-[#86764B] rounded-full animate-pulse" />
            <span className="text-[#86764B] text-sm font-medium">Совместимость: 92%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SwipeableCardProps {
  card: typeof resumeCards[0];
  onSwipe: (direction: "left" | "right") => void;
  direction: "left" | "right" | null;
}

function SwipeableCard({ card, onSwipe, direction }: SwipeableCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-20, 20]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      onSwipe(info.offset.x > 0 ? "right" : "left");
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      style={{ x, rotate, opacity }}
      animate={
        direction
          ? {
              x: direction === "right" ? 500 : -500,
              opacity: 0,
              transition: { duration: 0.3 },
            }
          : { x: 0, rotate: 0, opacity: 1 }
      }
      className="w-full h-full max-h-[580px] cursor-grab active:cursor-grabbing"
    >
      <ResumeCard card={card} swipeDirection={x} />
    </motion.div>
  );
}