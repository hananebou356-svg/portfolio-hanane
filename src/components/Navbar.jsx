import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          HANANE<span>.DEV</span>
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#stack">Stack</a></li>
        </ul>
        <div className="nav-actions">
          <button className="btn-primary hire-btn">HIRE ME</button>
          <button className="theme-toggle">
            <Moon size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
