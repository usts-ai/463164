import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaCalendar, FaHome } from 'react-icons/fa';
import Card from './Card';

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon }) => {
  const getIcon = () => {
    switch (icon) {
      case 'trophy':
        return <FaTrophy className="text-[#007BFF]" />;
      case 'users':
        return <FaUsers className="text-[#00BFFF]" />;
      case 'calendar':
        return <FaCalendar className="text-[#FFA500]" />;
      case 'home':
        return <FaHome className="text-[#40E0D0]" />;
      default:
        return <FaTrophy className="text-[#007BFF]" />;
    }
  };

  return (
    <Card>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
          <div className={`flex items-center mt-2 ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            <span className="text-sm font-medium">
              {change >= 0 ? '+' : ''}{change}%
            </span>
            <motion.span
              className="ml-1 text-xs"
              initial={{ rotate: 0 }}
              animate={{ rotate: change >= 0 ? 0 : 180 }}
            >
              ▲
            </motion.span>
          </div>
        </div>
        <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center text-2xl">
          {getIcon()}
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
