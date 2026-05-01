import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Payment = () => {
  const navigate = useNavigate();
  const [formOpened, setFormOpened] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const handleDone = () => {
    if (!formOpened) {
      window.open('https://docs.google.com/forms/d/e/1FAIpQLSd_gTmVqvwIe-QYqKkU5Fy_hAOgdrp-dlTziYracQT-aQTu4A/viewform?usp=publish-editor', '_blank');
      setFormOpened(true);
    } else {
      navigate('/confirmation');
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
      <div className="max-w-md w-full mx-auto">
        
        <motion.button
          variants={itemVariants}
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </motion.button>

        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 font-playfair">Secure Your Spot</h1>
          <p className="text-gray-300">Complete the payment to confirm your attendance</p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard className="mb-8">
            <div className="flex flex-col items-center">
              <div className="bg-white p-3 rounded-2xl shadow-inner mb-6 relative group">
                <div className="absolute inset-0 border-4 border-gold-500/20 rounded-2xl scale-[1.05] transition-transform group-hover:scale-[1.08] pointer-events-none" />
                <img 
                  src="/upi_qr.png" 
                  alt="UPI QR Code" 
                  className="w-48 h-48 object-cover rounded-xl"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://via.placeholder.com/200?text=QR+Code";
                  }}
                />
              </div>
              
              <div className="text-center mb-8">
                <p className="text-gray-400 text-sm mb-1">Amount to Pay</p>
                <div className="text-4xl font-bold text-white font-playfair tracking-wider">
                  <span className="text-gold-500">₹</span>800
                </div>
              </div>

              <div className="w-full space-y-4">
                {[
                  "Scan the QR Code",
                  "Pay ₹800",
                  "Save your payment screenshot",
                  "Click below to open & fill the form",
                  "Return here to confirm submission"
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center text-left bg-white/5 p-3 rounded-lg border border-white/5">
                    <div className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-500 flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-gray-200 text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <button
            onClick={handleDone}
            className="w-full flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-green-500/90 hover:bg-green-500 rounded-xl overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] border border-green-400/50"
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            {formOpened ? "I've Submitted the Form" : "Open Details Form"}
          </button>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Payment;
