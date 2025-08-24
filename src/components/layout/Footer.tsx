import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const socialIconVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
    hover: { scale: 1.2, transition: { duration: 0.2 } }
  };

  return (
    <footer className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white">
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Logo & About */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#40E0D0]">Sport</span>Tournois
            </h3>
            <p className="text-white/80 mb-6 text-sm">
              Plateforme dédiée à la gestion de tournois sportifs, au suivi des résultats en direct et à la gestion des joueurs et clubs.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="bg-white/10 hover:bg-white/20 h-10 w-10 rounded-full flex items-center justify-center"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaFacebookF />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-white/10 hover:bg-white/20 h-10 w-10 rounded-full flex items-center justify-center"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaTwitter />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-white/10 hover:bg-white/20 h-10 w-10 rounded-full flex items-center justify-center"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaInstagram />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-white/10 hover:bg-white/20 h-10 w-10 rounded-full flex items-center justify-center"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaYoutube />
              </motion.a>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wide">Liens rapides</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300 flex items-center">
                  <span className="bg-white/10 h-1.5 w-1.5 rounded-full inline-block mr-2"></span>
                  Accueil
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300 flex items-center">
                  <span className="bg-white/10 h-1.5 w-1.5 rounded-full inline-block mr-2"></span>
                  Tournois
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300 flex items-center">
                  <span className="bg-white/10 h-1.5 w-1.5 rounded-full inline-block mr-2"></span>
                  Joueurs
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300 flex items-center">
                  <span className="bg-white/10 h-1.5 w-1.5 rounded-full inline-block mr-2"></span>
                  Clubs
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300 flex items-center">
                  <span className="bg-white/10 h-1.5 w-1.5 rounded-full inline-block mr-2"></span>
                  Arbitres
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wide">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-white/80">
                <FaMapMarkerAlt className="mr-3 text-[#40E0D0]" />
                <span>123 Rue des Sports, 75001 Paris</span>
              </li>
              <li className="flex items-center text-white/80">
                <FaPhone className="mr-3 text-[#40E0D0]" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center text-white/80">
                <FaEnvelope className="mr-3 text-[#40E0D0]" />
                <span>contact@sporttournois.fr</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wide">Restez informés</h4>
            <p className="text-white/80 mb-4 text-sm">
              Inscrivez-vous à notre newsletter pour recevoir les dernières nouvelles sur les tournois à venir.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="bg-white/10 text-white placeholder-white/60 w-full py-3 pl-4 pr-14 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button 
                  type="submit" 
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-[#007BFF] p-1.5 rounded-md hover:bg-[#40E0D0] transition-colors duration-300"
                >
                  <FaEnvelope />
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0.3 } }}
          viewport={{ once: true }}
        >
          <p className="text-center md:text-left text-white/80 text-sm">
            © {currentYear} SportTournois. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-white/80">
            <a href="#" className="hover:text-white transition-colors duration-300">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Mentions légales</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
