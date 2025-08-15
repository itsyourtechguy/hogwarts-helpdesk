import { quotes } from '../../data/quotes';
import { useTheme } from '../../context/ThemeContext';

export const QuoteDisplay = ({ mode = 'login' }) => {
  const { theme } = useTheme();
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className={`p-12 flex flex-col justify-center items-start max-w-[700px] ${theme === 'hogwarts' ? 'text-white' : 'text-black'}`}>
      <blockquote className="text-2xl italic mb-6 border-l-4 border-yellow-500 pl-6">
        "{quote.quote}"
      </blockquote>
      <footer className="text-xl text-yellow-400">— {quote.author}</footer>
      <div className="mt-12 text-6xl animate-bounce">
        {mode === 'register' ? '🪄' : '📜'}
      </div>
    </div>
  );
};