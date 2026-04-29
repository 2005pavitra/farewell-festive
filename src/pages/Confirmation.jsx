import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { Home } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Confirmation = () => {
  const navigate = useNavigate();
  const [windowDimension, setWindowDimension] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const detectSize = () => {
    setWindowDimension({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  useEffect(() => {
    window.addEventListener('resize', detectSize);
    return () => {
      window.removeEventListener('resize', detectSize);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.2 } 
    },
    exit: { opacity: 0, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative z-10">
      <Confetti
        width={windowDimension.width}
        height={windowDimension.height}
        recycle={false}
        numberOfPieces={400}
        gravity={0.15}
        colors={['#f59e0b', '#fef08a', '#ffffff', '#3b82f6']}
      />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="max-w-md w-full"
      >
        <GlassCard className="text-center py-12">
          <motion.div variants={itemVariants} className="mb-6 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center border-4 border-green-500/30">
              <span className="text-6xl">🎉</span>
            </div>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl font-bold text-white mb-4 font-playfair leading-tight">
            You're officially on the list!
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-gray-300 text-lg mb-8">
            See you at RK Regency on <span className="text-gold-500 font-semibold">8th May</span> 💛
          </motion.p>

          <motion.div variants={itemVariants}>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/10"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </button>
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default Confirmation;
