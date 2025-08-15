import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { quotes } from '../data/quotes';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isLoggedIn } = useAuth();
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  // scroll fade-in effect
  useEffect(() => {
    const handleScroll = () => {
      const welcomeEl = document.querySelector('.welcome');
      const scrollY = window.scrollY;
      welcomeEl.style.opacity = 1 - scrollY / 300;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="welcome min-h-screen flex flex-col items-center justify-center text-center px-6 transition-opacity duration-700">
      {/* Main Title */}
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text animate-pulse">
          🧙 Hogwarts Helpdesk
        </h1>

        <p className="text-xl mb-10 text-gray-300 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Report magical mishaps, from trolls in bathrooms to sentient soup.  
          <span className="block mt-2">The Ministry of Magic is too slow — we’ve got your back.</span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
          <Link
            to={isLoggedIn ? "/complaints/new" : "/login"}
            className="group bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 
                       text-white px-8 py-4 rounded-lg font-semibold shadow-lg
                       transform transition-all duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            🔐 Enter the Castle
            <span className="block text-sm opacity-75 group-hover:opacity-100 transition">Log in to report</span>
          </Link>

          <Link
            to="/complaints"
            className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 
                       text-white px-8 py-4 rounded-lg font-semibold shadow-lg
                       transform transition-all duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-purple-300"
          >
            📃 View Complaints
            <span className="block text-sm opacity-75 group-hover:opacity-100 transition">See the chaos</span>
          </Link>
        </div>

        {/* Quote */}
        <blockquote className="text-gray-400 italic max-w-lg mx-auto border-l-4 border-purple-500 pl-4 mt-8 text-lg">
          "{randomQuote.quote}"
          <footer className="text-sm mt-2 text-gray-500">— {randomQuote.author}</footer>
        </blockquote>

        {/* Floating Sparkles */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-300 rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}vw`,
                top: `${Math.random() * 100}vh`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: '2s',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;