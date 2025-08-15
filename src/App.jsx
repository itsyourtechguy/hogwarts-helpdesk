import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import ComplaintList from './pages/ComplaintList';
import NewComplaint from './pages/NewComplaint';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme } = useTheme();

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${theme === 'hogwarts' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        <main className="p-6">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/complaints" element={<ComplaintList />} />
            <Route path="/complaints/new" element={<NewComplaint />} />
            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;