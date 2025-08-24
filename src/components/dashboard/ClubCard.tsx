import React from 'react';
import { motion } from 'framer-motion';
import { ClubData } from '../../data/mockData';
import Card from '../ui/Card';
import { FaUsers, FaMapMarkerAlt, FaTrophy, FaChartLine } from 'react-icons/fa';

interface ClubCardProps {
  club: ClubData;
}

const ClubCard: React.FC<ClubCardProps> = ({ club }) => {
  return (
    <Card>
      <div className="flex flex-col sm:flex-row items-center">
        <div className="mb-4 sm:mb-0 sm:mr-4">
          <div className="h-16 w-16 rounded-full overflow-hidden bg-gray-200 border-2 border-gray-100">
            <img 
              src={club.logo} 
              alt={club.name} 
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-bold text-gray-900">{club.name}</h3>
          <div className="flex items-center justify-center sm:justify-start text-sm text-gray-500 mb-2">
            <FaMapMarkerAlt className="mr-1 text-[#007BFF]" />
            {club.location}
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="flex flex-col items-center sm:items-start text-sm">
              <span className="text-gray-500 flex items-center">
                <FaUsers className="mr-1 text-[#007BFF]" /> Membres
              </span>
              <span className="font-bold">{club.members}</span>
            </div>
            
            <div className="flex flex-col items-center sm:items-start text-sm">
              <span className="text-gray-500 flex items-center">
                <FaTrophy className="mr-1 text-[#007BFF]" /> Tournois
              </span>
              <span className="font-bold">{club.tournaments}</span>
            </div>
            
            <div className="flex flex-col items-center sm:items-start text-sm">
              <span className="text-gray-500 flex items-center">
                <FaChartLine className="mr-1 text-[#007BFF]" /> % Victoires
              </span>
              <span className="font-bold">{club.winRate}%</span>
            </div>
          </div>
        </div>
        
        <motion.button
          className="mt-3 sm:mt-0 sm:ml-2 bg-[#007BFF] text-white px-4 py-2 rounded-lg text-sm font-medium"
          whileHover={{ backgroundColor: '#0056b3' }}
          whileTap={{ scale: 0.98 }}
        >
          Détails
        </motion.button>
      </div>
    </Card>
  );
};

export default ClubCard;
