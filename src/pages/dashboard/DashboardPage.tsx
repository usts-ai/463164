import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import StatCard from '../../components/ui/StatCard';
import TournamentCard from '../../components/dashboard/TournamentCard';
import MatchCard from '../../components/dashboard/MatchCard';
import PlayerCard from '../../components/dashboard/PlayerCard';
import ClubCard from '../../components/dashboard/ClubCard';
import TournamentChart from '../../components/dashboard/TournamentChart';
import PlayersChart from '../../components/dashboard/PlayersChart';
import { mockStats, mockTournaments, mockMatches, mockPlayers, mockClubs, mockChartData } from '../../data/mockData';
import { FaSearch, FaFilter, FaSyncAlt, FaChevronRight } from 'react-icons/fa';

const DashboardPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simuler un temps de chargement
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  // Animations variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  // Animation pour l'écran de chargement
  if (isLoading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[80vh]">
          <motion.div
            className="h-16 w-16 border-4 border-t-[#007BFF] border-r-[#007BFF]/70 border-b-[#007BFF]/40 border-l-[#007BFF]/20 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.p
            className="mt-4 text-lg text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Chargement du tableau de bord...
          </motion.p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div
        className="container mx-auto px-4 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <motion.div 
          className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-2xl p-8 mb-8 relative overflow-hidden"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617803021851-8a6a2ad6ce27?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] opacity-10 bg-cover bg-center" />
          
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Bienvenue sur SportTournois</h1>
            <p className="text-lg opacity-90 mb-6">
              Gérez facilement vos tournois, suivez les résultats en direct et organisez vos compétitions comme un pro
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                className="bg-white text-[#007BFF] font-medium px-6 py-3 rounded-lg flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Créer un tournoi
              </motion.button>
              <motion.button
                className="bg-white/20 text-white font-medium px-6 py-3 rounded-lg flex items-center"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Explorer les tournois
              </motion.button>
            </div>
          </div>
          
          {/* Floating Elements Animation */}
          <motion.div
            className="absolute right-10 top-10 h-24 w-24 bg-white/10 rounded-full"
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          <motion.div
            className="absolute right-32 bottom-10 h-16 w-16 bg-white/5 rounded-full"
            animate={{
              y: [0, 10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        </motion.div>
        
        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={itemVariants}
        >
          {mockStats.map((stat) => (
            <StatCard
              key={stat.id}
              title={stat.name}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
            />
          ))}
        </motion.div>
        
        {/* Charts Row */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
          variants={itemVariants}
        >
          <TournamentChart data={mockChartData.tournaments} />
          <PlayersChart data={mockChartData.players} />
        </motion.div>
        
        {/* Upcoming Tournaments Section */}
        <motion.div 
          className="mb-8" 
          variants={itemVariants}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Tournois à venir</h2>
              <p className="text-sm text-gray-500">Découvrez les prochains tournois et inscrivez-vous</p>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                className="p-2 text-gray-500 hover:text-[#007BFF]"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaFilter />
              </motion.button>
              <motion.button
                className="p-2 text-gray-500 hover:text-[#007BFF]"
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
              >
                <FaSyncAlt />
              </motion.button>
              <motion.button 
                className="flex items-center text-[#007BFF] font-medium text-sm"
                whileHover={{ x: 3 }}
              >
                Voir tous 
                <FaChevronRight className="ml-1" />
              </motion.button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockTournaments.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        </motion.div>
        
        {/* Live Matches Section */}
        <motion.div 
          className="mb-8" 
          variants={itemVariants}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Matchs en direct</h2>
              <p className="text-sm text-gray-500">Suivez les résultats des matchs en temps réel</p>
            </div>
            <motion.button 
              className="flex items-center text-[#007BFF] font-medium text-sm"
              whileHover={{ x: 3 }}
            >
              Voir tous 
              <FaChevronRight className="ml-1" />
            </motion.button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockMatches.slice(0, 4).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </motion.div>
        
        {/* Players & Clubs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Players Section */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Joueurs populaires</h2>
                <p className="text-sm text-gray-500">Les joueurs les mieux classés actuellement</p>
              </div>
              <motion.button 
                className="flex items-center text-[#007BFF] font-medium text-sm"
                whileHover={{ x: 3 }}
              >
                Voir tous 
                <FaChevronRight className="ml-1" />
              </motion.button>
            </div>
            <div className="space-y-4">
              {mockPlayers.slice(0, 3).map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          </motion.div>
          
          {/* Clubs Section */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Clubs partenaires</h2>
                <p className="text-sm text-gray-500">Les clubs participant à nos tournois</p>
              </div>
              <motion.button 
                className="flex items-center text-[#007BFF] font-medium text-sm"
                whileHover={{ x: 3 }}
              >
                Voir tous 
                <FaChevronRight className="ml-1" />
              </motion.button>
            </div>
            <div className="space-y-4">
              {mockClubs.slice(0, 3).map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Layout>
  );
};

export default DashboardPage;
