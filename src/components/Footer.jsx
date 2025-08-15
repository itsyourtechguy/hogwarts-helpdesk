import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer
      className={`py-6 mt-12 border-t transition-colors duration-300
        ${theme === 'hogwarts'
          ? 'bg-gray-900 border-gray-700 text-gray-400'
          : 'bg-white border-gray-200 text-gray-600'
        }`}
    >
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center gap-2 text-lg">
            <span className="text-2xl">🧙‍♂️</span>
            <span className="font-semibold">Made with Magic</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;