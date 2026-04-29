import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Home = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: { duration: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.div 
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative z-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="max-w-2xl w-full mx-auto text-center">
        
        <motion.div variants={itemVariants} className="mb-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-500 text-sm font-medium tracking-wide mb-6">
            With Love from IT Batch 2027 💛
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight font-playfair">
            Farewell IT<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-yellow-200">
              Batch 2026 🎓
            </span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-lg mx-auto">
            Join us for an unforgettable evening as we celebrate the memories, the laughs, and the journey we've shared.
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard className="mb-8">
            <div className="space-y-6 text-left">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Date & Time</h3>
                  <p className="text-gray-300">8th May, 2026 (Tentative ±1-2 days)</p>
                  <p className="text-gray-400 text-sm mt-1">Evening Event</p>
                </div>
              </div>
              
              <div className="h-px w-full bg-white/10" />

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Venue</h3>
                  <p className="text-gray-300">RK Regency, Main Rd, Sawan Nagar</p>
                  <p className="text-gray-400 text-sm mt-1">Halalpura, Lalghati, Bhopal</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <button
            onClick={() => navigate('/payment')}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-navy-900 bg-gradient-to-r from-gold-500 to-yellow-400 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)]"
          >
            <span className="relative z-10 flex items-center">
              Confirm Your Spot
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Home;
