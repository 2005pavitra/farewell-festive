import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';
import AnimatedBackground from './components/AnimatedBackground';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-navy-900 overflow-hidden font-inter">
        <AnimatedBackground />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
