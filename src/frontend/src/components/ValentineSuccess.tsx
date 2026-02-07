import { Heart } from 'lucide-react';
import { GIRL_NAME } from '@/constants/valentine';

export default function ValentineSuccess() {
  return (
    <div className="text-center animate-fade-in-scale">
      <div className="flex justify-center mb-8">
        <div className="relative">
          <Heart className="w-24 h-24 text-romantic-pink fill-romantic-pink animate-heartbeat-fast" />
          <Heart className="w-24 h-24 text-romantic-pink fill-romantic-pink animate-heartbeat-fast absolute top-0 left-0 opacity-50 animate-ping" />
        </div>
      </div>

      <h1 className="text-5xl md:text-6xl font-bold text-romantic-pink mb-8 font-serif">
        Yay! 🎉
      </h1>

      <div className="mb-8 flex justify-center">
        <div className="bg-white rounded-2xl shadow-romantic-lg p-4 max-w-md">
          <img
            src="/assets/generated/valentine-success-meme.dim_400x400.png"
            alt="Success meme"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>

      <p className="text-3xl font-semibold text-romantic-pink-dark mb-4">
        Good choice, {GIRL_NAME} ❤️
      </p>

      <p className="text-xl text-foreground/70">
        I knew you'd say yes! 💕
      </p>

      <div className="mt-8 flex justify-center gap-2">
        <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-bounce" style={{ animationDelay: '0s' }} />
        <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-bounce" style={{ animationDelay: '0.1s' }} />
        <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-bounce" style={{ animationDelay: '0.2s' }} />
      </div>
    </div>
  );
}
