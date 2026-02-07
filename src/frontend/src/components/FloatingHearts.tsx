import { Heart } from 'lucide-react';

export default function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${8 + Math.random() * 4}s`,
    size: Math.random() * 20 + 15,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-up"
          style={{
            left: heart.left,
            bottom: '-50px',
            animationDelay: heart.animationDelay,
            animationDuration: heart.animationDuration,
          }}
        >
          <Heart
            className="text-romantic-pink fill-romantic-pink"
            style={{
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              opacity: heart.opacity,
            }}
          />
        </div>
      ))}
    </div>
  );
}
