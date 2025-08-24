import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import Card from '../ui/Card';
import { Tournament } from '../../data/mockData';

interface TournamentCardProps {
  tournament: Tournament;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ tournament }) => {
  const getStatusClass = () => {
    switch (tournament.status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'ongoing':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusText = () => {
    switch (tournament.status) {
      case 'upcoming':
        return 'À venir';
      case 'ongoing':
        return 'En cours';
      case 'completed':
        return 'Terminé';
      default:
        return 'À venir';
    }
  };

  // Date formatting
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <Card className="h-full overflow-hidden">
      <div className="relative">
        <div className="h-40 overflow-hidden rounded-lg">
          <motion.img
            src={tournament.image}
            alt={tournament.name}
            className="w-full h-full object-cover transform"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-2 right-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass()}`}>
              {getStatusText()}
            </span>
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{tournament.name}</h3>
          
          <div className="mt-3 space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <FaCalendar className="mr-2 text-[#007BFF]" />
              {formatDate(tournament.date)}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <FaMapMarkerAlt className="mr-2 text-[#007BFF]" />
              {tournament.location}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <FaUsers className="mr-2 text-[#007BFF]" />
              {tournament.participants} participants
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
              {tournament.category}
            </span>
            <motion.button
              className="text-sm font-medium text-[#007BFF] hover:text-[#40E0D0]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir les détails
            </motion.button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TournamentCard;
