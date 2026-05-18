import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingCart, User, Search, LogOut, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { AnimatedButton } from '../ui-elements';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Browse', path: '/browse' },
    { title: 'How it Works', path: '/#how-it-works' },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "bg-white/80 backdrop-blur-md border-b border-gray-200" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 180 }}
            className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white"
          >
            <ShoppingCart size={24} />
          </motion.div>
          <span className={cn("text-xl font-bold tracking-tight", isScrolled ? "text-gray-900" : "text-gray-900")}>
            SmartRental
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-indigo-600",
                location.pathname === link.path ? "text-indigo-600" : "text-gray-600"
              )}
            >
              {link.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <AnimatedButton 
            variant="ghost" 
            className="p-2"
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
          </AnimatedButton>
          <Link to="/browse">
            <AnimatedButton variant="ghost" className="p-2">
              <Search size={20} className="text-gray-600" />
            </AnimatedButton>
          </Link>
          <Link to="/auth">
            <AnimatedButton variant="primary" className="hidden md:flex items-center gap-2 text-sm px-5 py-2">
              <User size={18} />
              Sign In
            </AnimatedButton>
          </Link>
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-gray-600 hover:text-indigo-600"
                >
                  {link.title}
                </Link>
              ))}
              <AnimatedButton variant="primary" className="w-full flex items-center justify-center gap-2">
                <User size={18} />
                Sign In
              </AnimatedButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
