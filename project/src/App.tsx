import { useState } from "react";
import { SwipeScreen } from "./components/SwipeScreen";
import { MatchScreen } from "./components/MatchScreen";
import { ContactScreen } from "./components/ContactScreen";

export default function App() {
  const [screen, setScreen] = useState<"swipe" | "match" | "contact">("swipe");
  const [likedCards, setLikedCards] = useState<number[]>([]);

  const handleMatch = (liked: number[]) => {
    setLikedCards(liked);
    if (liked.length >= 3) {
      setScreen("match");
    }
  };

  const handleContactClick = () => {
    setScreen("contact");
  };

  const handleRestart = () => {
    setScreen("swipe");
    setLikedCards([]);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-[430px] h-[932px] bg-black rounded-[60px] overflow-hidden shadow-2xl relative border-[14px] border-gray-900">
        {/* iPhone Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-black rounded-b-3xl z-50" />
        
        {/* Content */}
        <div className="h-full w-full overflow-hidden">
          {screen === "swipe" && <SwipeScreen onMatch={handleMatch} />}
          {screen === "match" && <MatchScreen onContactClick={handleContactClick} />}
          {screen === "contact" && <ContactScreen onBack={handleRestart} />}
        </div>
      </div>
    </div>
  );
}
