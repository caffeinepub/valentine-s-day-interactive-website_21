import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { GIRL_NAME } from '@/constants/valentine';

interface ValentineQuestionProps {
  onYesClick: () => void;
}

export default function ValentineQuestion({ onYesClick }: ValentineQuestionProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonMoved, setIsNoButtonMoved] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize position when component mounts
    if (noButtonRef.current && containerRef.current) {
      const rect = noButtonRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      setNoButtonPosition({
        x: rect.left - containerRect.left,
        y: rect.top - containerRect.top,
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries (with padding)
    const padding = 20;
    const maxX = container.width - button.width - padding;
    const maxY = container.height - button.height - padding;

    // Generate random position
    const newX = Math.random() * maxX + padding;
    const newY = Math.random() * maxY + padding;

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonMoved(true);
  };

  const handleNoButtonInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[500px] flex flex-col items-center justify-center"
    >
      <div className="text-center mb-12 animate-fade-in">
        <div className="flex justify-center mb-6">
          <Heart className="w-20 h-20 text-romantic-pink fill-romantic-pink animate-heartbeat" />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-romantic-pink mb-4 font-serif px-4">
          {GIRL_NAME}, will you be my Valentine?
        </h1>
        <p className="text-xl text-foreground/70">
          Choose wisely... 💕
        </p>
      </div>

      <div className="flex gap-6 items-center justify-center relative z-20">
        <Button
          onClick={onYesClick}
          size="lg"
          className="bg-romantic-pink hover:bg-romantic-pink-dark text-white font-semibold text-xl px-12 py-6 rounded-full shadow-romantic transition-all duration-300 hover:scale-110 hover:shadow-romantic-lg"
        >
          Yes! 💖
        </Button>

        <Button
          ref={noButtonRef}
          onMouseEnter={handleNoButtonInteraction}
          onTouchStart={handleNoButtonInteraction}
          onClick={(e) => e.preventDefault()}
          variant="outline"
          size="lg"
          className={`font-semibold text-xl px-12 py-6 rounded-full border-2 border-romantic-pink text-romantic-pink hover:bg-romantic-pink/10 transition-all duration-200 ${
            isNoButtonMoved ? 'absolute' : ''
          }`}
          style={
            isNoButtonMoved
              ? {
                  left: `${noButtonPosition.x}px`,
                  top: `${noButtonPosition.y}px`,
                  transition: 'all 0.3s ease-out',
                }
              : undefined
          }
        >
          No
        </Button>
      </div>

      <p className="mt-8 text-sm text-foreground/50 italic">
        (Hint: The "No" button is a bit shy... 😊)
      </p>
    </div>
  );
}
