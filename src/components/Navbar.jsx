import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { currentUser, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleNewComplaintClick = () => {
    if (!isLoggedIn) {
      alert("You must be logged in to report a magical incident!");
      navigate("/login");
    } else {
      navigate("/complaints/new");
    }
  };

  const handleLoginLogoutClick = () => {
    if (isLoggedIn) {
      logout();
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="bg-gray-800 p-4 shadow-lg border-b border-gray-700 rounded">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo / Title */}
        <div
          className="text-2xl font-bold text-center text-blue-400 cursor-pointer hover:text-blue-300 transition"
          onClick={() => navigate("/")}
        >
          🧙 Hogwarts Helpdesk
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6 text-lg">
          {/* New Complaint Button */}
          <button
            onClick={handleNewComplaintClick}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 
                         text-white px-5 py-1.5 rounded-md font-medium shadow transition 
                         transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            ✨🪄 New Complaint
          </button>

          {/* Complaints List Button */}
          <button
            onClick={() => navigate("/complaints")}
            className="text-purple-400 hover:text-purple-300 transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none"
          >
            📃 Complaints
          </button>

          {/* Login Button */}
          <button
            onClick={handleLoginLogoutClick}
            className="text-purple-400 hover:text-purple-300 transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none"
          >
            {isLoggedIn ? `Logout, ${currentUser.username}` : "🔐 Login"}
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="font-large transition-all duration-300 transform hover:scale-110 focus:outline-none"
            aria-label={`Switch to ${theme === 'hogwarts' ? 'Muggle' : 'Hogwarts'} mode`}
          >
            {theme === 'hogwarts' ? (
              <>🧑‍💼</>
            ) : (
              <>🧙</>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
