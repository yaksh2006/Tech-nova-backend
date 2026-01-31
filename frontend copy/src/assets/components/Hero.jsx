import React from 'react';
import { motion } from 'framer-motion';
import { PlayIcon, ArrowRightIcon } from '@heroicons/react/24/solid';

const Hero = () => {
  return (
    <section className="min-h-screen pt-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-odisha-primary to-odisha-secondary bg-clip-text text-transparent">
                Learning
              </span>
              <br />
              <span className="text-gray-800">that feels like</span>
              <br />
              <span className="bg-gradient-to-r from-odisha-accent to-purple-600 bg-clip-text text-transparent">
                Play
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Empowering rural Odisha through gamified education. 
              Learn, play, and grow with interactive lessons in Odia and English.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-odisha-primary to-odisha-secondary text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2"
              >
                <span>Start Learning</span>
                <ArrowRightIcon className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-odisha-primary text-odisha-primary px-8 py-4 rounded-full font-semibold flex items-center space-x-2"
              >
                <PlayIcon className="w-5 h-5" />
                <span>Watch Demo</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right - Animated Illustration */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl border">
              <div className="grid grid-cols-2 gap-4">
                {/* Animated Cards */}
                {['Math', 'Science', 'Odia', 'History'].map((subject, index) => (
                  <motion.div
                    key={subject}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-blue-100 to-green-100 p-4 rounded-xl text-center cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h3 className="font-semibold text-gray-800">{subject}</h3>
                    <p className="text-sm text-gray-600">5 lessons</p>
                  </motion.div>
                ))}
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-yellow-100 rounded-full p-3 shadow-lg"
              >
                <span className="text-2xl">🏆</span>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-green-100 rounded-full p-3 shadow-lg"
              >
                <span className="text-2xl">⭐</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;