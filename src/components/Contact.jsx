import { Github, Linkedin, Twitter } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-card glass-card">
          <div className="contact-header">
            <h2>Let's Build the <span>Future</span></h2>
            <p>Have a project in mind? Let's collaborate to create something extraordinary.</p>
          </div>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Email Address" />
            </div>
            <select>
              <option disabled selected>Select Service</option>
              <option>Fullstack Development</option>
              <option>AI Integration</option>
              <option>Workflow Automation</option>
            </select>
            <textarea placeholder="Project Details"></textarea>
            <button type="submit" className="btn-primary submit-btn">TRANSMIT MESSAGE</button>
          </form>

          <div className="social-links">
            <a href="#"><Github size={20} /></a>
            <a href="#"><Linkedin size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
      <footer className="footer">
        <p>&copy; 2024 HANANE BOUYZOURAN . ALL RIGHTS RESERVED .</p>
      </footer>
    </section>
  );
};

export default Contact;
