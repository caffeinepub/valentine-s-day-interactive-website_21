import { useState } from 'react';
import ValentineQuestion from './components/ValentineQuestion';
import ValentineSuccess from './components/ValentineSuccess';
import FloatingHearts from './components/FloatingHearts';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleYesClick = () => {
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <FloatingHearts />
      
      <main className="relative z-10 w-full max-w-2xl px-4">
        {!showSuccess ? (
          <ValentineQuestion onYesClick={handleYesClick} />
        ) : (
          <ValentineSuccess />
        )}
      </main>

      <footer className="absolute bottom-4 left-0 right-0 text-center z-10">
        <p className="text-sm text-foreground/60">
          © 2025. Built with <span className="text-romantic-pink">♥</span> using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-pink hover:text-romantic-pink-dark transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
