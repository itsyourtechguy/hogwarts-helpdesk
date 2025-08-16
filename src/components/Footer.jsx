import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer
      className={`py-6 mt-12 border-t transition-colors duration-300
        ${theme === 'hogwarts'
          ? 'border-gray-700 hogwarts'
          : 'border-gray-200 muggle'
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