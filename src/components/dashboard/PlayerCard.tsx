import React from 'react';
import { motion } from 'framer-motion';
import { Player } from '../../data/mockData';
import Card from '../ui/Card';
import { FaStar, FaTrophy, FaSadTear } from 'react-icons/fa';

interface PlayerCardProps {
  player: Player;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
  return (
    <Card>
      <div className="flex flex-col sm:flex-row items-center sm:items-start">
        <div className="relative mb-4 sm:mb-0 sm:mr-4">
          <motion.div
            className="h-20 w-20 rounded-full overflow-hidden"
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src={player.avatar} 
              alt={player.name} 
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute -bottom-1 -right-1 bg-[#007BFF] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold border-2 border-white">
            {Math.floor(player.rating)}
          </div>
        </div>
        
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-bold text-gray-900">{player.name}</h3>
          <p className="text-sm text-gray-500 mb-2">{player.club} • {player.position}</p>
          
          <div className="flex flex-wrap justify-center sm:justify-start gap-1 mb-3">
            {player.badges.slice(0, 3).map((badge, index) => (
              <span 
                key={index} 
                className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>
          
          <div className="flex justify-around sm:justify-start sm:space-x-6 mt-2 text-sm">
            <div className="flex items-center text-green-600">
              <FaTrophy className="mr-1" />
              <span>{player.victories}</span>
            </div>
            <div className="flex items-center text-red-600">
              <FaSadTear className="mr-1" />
              <span>{player.defeats}</span>
            </div>
            <div className="flex items-center text-amber-500">
              <FaStar className="mr-1" />
              <span>{player.rating}</span>
            </div>
          </div>
        </div>
        
        <motion.button
          className="mt-3 sm:mt-0 sm:ml-2 bg-transparent text-[#007BFF] hover:text-[#0056b3] font-medium text-sm flex items-center px-0"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
        >
          Profil
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
    </Card>
  );
};

export default PlayerCard;
