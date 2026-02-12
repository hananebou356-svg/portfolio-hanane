import { motion } from 'framer-motion';
import { Cpu, Zap } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge">
            <span className="dot"></span> SYSTEM ONLINE
          </div>
          <h1>
            Building the <span className="gradient-text">Future</span> with Code & AI Intelligence
          </h1>
          <p>
            I am Hanane BOUYZOURAN, I architect scalable web solutions and integrate next-gen AI automation to transform businesses.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">INITIATE PROJECT</button>
            <button className="btn-secondary">EXPLORE SERVICES</button>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="main-image-circle">
            {/* 
              ACTION REQUIRED: Save your photo as 'profile.jpg' in the '/public' folder 
            */}
            <img src="/profile.jpg" alt="Hanane BOUYZOURAN" />
            <div className="glow-ring"></div>
          </div>
          
          <motion.div 
            className="floating-card work-status"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="status-icon success"><Zap size={14} /></div>
            <div>
              <p className="card-label">Status</p>
              <p className="card-value">Open to Work</p>
            </div>
          </motion.div>

          <motion.div 
            className="floating-card ai-focus"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="status-icon info"><Cpu size={14} /></div>
            <div>
              <p className="card-label">Focus</p>
              <p className="card-value">AI Integration</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero-bg-accent"></div>
    </section>
  );
};

export default Hero;
