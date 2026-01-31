import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/solid';

const SubjectCard = ({ subject, icon, lessons, color }) => {
  const gradients = {
    math: 'from-blue-500 to-purple-600',
    science: 'from-green-500 to-teal-600',
    odia: 'from-odisha-primary to-orange-600',
    history: 'from-amber-500 to-red-600'
  };

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${gradients[subject]} flex items-center justify-center mb-4`}>
        <span className="text-2xl text-white">{icon}</span>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-800 mb-2 capitalize">
        {subject}
      </h3>
      <p className="text-gray-600 mb-4">{lessons} interactive lessons</p>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Progress</span>
          <span>30%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '30%' }}
            transition={{ duration: 1 }}
            className={`h-2 rounded-full bg-gradient-to-r ${gradients[subject]}`}
          />
        </div>
      </div>

      {/* Footer */}
      <motion.div
        whileHover={{ x: 5 }}
        className="flex items-center justify-between text-odisha-primary font-semibold"
      >
        <span>Continue learning</span>
        <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </motion.div>
    </motion.div>
  );
};

export default SubjectCard;