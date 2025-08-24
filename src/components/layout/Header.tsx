import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaBell, FaUser, FaSearch } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#007BFF] shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              <span className="text-[#40E0D0]">Sport</span>Tournois
            </h1>
          </motion.div>

          {/* Desktop Nav */}
          <motion.nav 
            className="hidden md:flex items-center space-x-8"
            variants={navVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.a 
              href="#" 
              className="text-white hover:text-[#40E0D0] transition-colors duration-300 font-medium"
              variants={itemVariants}
            >
              Accueil
            </motion.a>
            <motion.a 
              href="#" 
              className="text-white hover:text-[#40E0D0] transition-colors duration-300 font-medium"
              variants={itemVariants}
            >
              Tournois
            </motion.a>
            <motion.a 
              href="#" 
              className="text-white hover:text-[#40E0D0] transition-colors duration-300 font-medium"
              variants={itemVariants}
            >
              Joueurs
            </motion.a>
            <motion.a 
              href="#" 
              className="text-white hover:text-[#40E0D0] transition-colors duration-300 font-medium"
              variants={itemVariants}
            >
              Clubs
            </motion.a>
          </motion.nav>

          {/* Right Side - Search, Notifications, Profile */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSearch className="text-white text-xl cursor-pointer" />
            </motion.div>
            
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaBell className="text-white text-xl cursor-pointer" />
              {notifications > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </motion.div>
            
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer">
                <FaUser className="text-white" />
              </div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.div 
            className="md:hidden"
            whileTap={{ scale: 0.9 }}
          >
            <button 
              className="text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-[#007BFF] shadow-xl"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-white py-2 px-4 rounded hover:bg-white/10 transition-colors duration-300">
                Accueil
              </a>
              <a href="#" className="text-white py-2 px-4 rounded hover:bg-white/10 transition-colors duration-300">
                Tournois
              </a>
              <a href="#" className="text-white py-2 px-4 rounded hover:bg-white/10 transition-colors duration-300">
                Joueurs
              </a>
              <a href="#" className="text-white py-2 px-4 rounded hover:bg-white/10 transition-colors duration-300">
                Clubs
              </a>
              <div className="flex items-center justify-between pt-4 border-t border-white/20">
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <FaSearch className="text-white text-xl cursor-pointer" />
                  </div>
                  
                  <div className="relative">
                    <FaBell className="text-white text-xl cursor-pointer" />
                    {notifications > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                        {notifications}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer">
                    <FaUser className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
