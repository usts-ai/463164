import React from 'react';
import { motion } from 'framer-motion';
import { Match } from '../../data/mockData';
import Card from '../ui/Card';
import { FaClock, FaMapPin, FaUserTie } from 'react-icons/fa';

interface MatchCardProps {
  match: Match;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const getStatusColor = () => {
    switch (match.status) {
      case 'scheduled':
        return 'border-blue-500';
      case 'in-progress':
        return 'border-green-500';
      case 'completed':
        return 'border-gray-500';
      default:
        return 'border-blue-500';
    }
  };

  const getStatusText = () => {
    switch (match.status) {
      case 'scheduled':
        return 'Programmé';
      case 'in-progress':
        return 'En cours';
      case 'completed':
        return 'Terminé';
      default:
        return 'Programmé';
    }
  };

  const getStatusBadgeColor = () => {
    switch (match.status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <Card className={`border-l-4 ${getStatusColor()}`}>
      <div className="relative">
        <div className="absolute top-0 right-0">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusBadgeColor()}`}>
            {getStatusText()}
          </span>
        </div>
        
        {/* Match Opponents */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex flex-col items-center text-center w-5/12">
            <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold text-lg mb-2">
              {match.player1.substring(0, 2)}
            </div>
            <h4 className="text-sm font-semibold line-clamp-1">{match.player1}</h4>
          </div>
          
          <div className="flex flex-col items-center w-2/12">
            {match.status === 'scheduled' ? (
              <div className="text-sm text-gray-500 font-medium">VS</div>
            ) : (
              <div className="flex items-center bg-gray-100 px-3 py-1 rounded-lg">
                <span className="text-lg font-bold text-gray-900">{match.score1 ?? '-'}</span>
                <span className="text-gray-400 mx-2">:</span>
                <span className="text-lg font-bold text-gray-900">{match.score2 ?? '-'}</span>
              </div>
            )}
          </div>
          
          <div className="flex flex-col items-center text-center w-5/12">
            <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold text-lg mb-2">
              {match.player2.substring(0, 2)}
            </div>
            <h4 className="text-sm font-semibold line-clamp-1">{match.player2}</h4>
          </div>
        </div>
        
        {/* Match Details */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center text-xs text-gray-500">
              <FaClock className="mr-1 text-[#007BFF]" />
              <span>{formatDate(match.date)}</span>
            </div>
            <div className="flex items-center text-xs text-gray-500">
              <FaMapPin className="mr-1 text-[#007BFF]" />
              <span>{match.court}</span>
            </div>
            <div className="flex items-center text-xs text-gray-500">
              <FaUserTie className="mr-1 text-[#007BFF]" />
              <span>{match.referee}</span>
            </div>
          </div>
        </div>
        
        {/* Action Button */}
        {match.status !== 'completed' && (
          <motion.button
            className="w-full mt-4 py-2 bg-[#007BFF] text-white rounded-lg text-sm font-medium"
            whileHover={{ backgroundColor: '#0056b3' }}
            whileTap={{ scale: 0.98 }}
          >
            {match.status === 'scheduled' ? "Suivre le match" : "Voir en direct"}
          </motion.button>
        )}
      </div>
    </Card>
  );
};

export default MatchCard;
