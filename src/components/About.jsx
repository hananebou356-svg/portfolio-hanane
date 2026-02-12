import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title">
          <p className="badge">/ About Me</p>
          <h2>Bridging the gap between complex backend logic and intuitive frontend experiences.</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h3>Fullstack Engineering meets <span>Automation</span></h3>
            <p>
              I specialize in building robust applications using the <strong>MERN stack</strong> (MongoDB, Express, React, Node.js). But I don't stop at coding. I leverage modern AI tools to automate workflows, making businesses more efficient and scalable.
            </p>
            <p>
              Whether it's crafting a pixel-perfect UI or training a custom AI model, my goal is to deliver futuristic solutions that solve real-world problems today.
            </p>
            <ul className="about-list">
              <li>Certified React Developer</li>
              <li>Database Architect (MongoDB/SQL)</li>
              <li>AI Workflow Automation Expert</li>
            </ul>
          </div>

          <motion.div 
            className="about-code-window"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="code-header">
              <div className="dots">
                <span></span><span></span><span></span>
              </div>
              <div className="file-name">hanane_profile.json</div>
            </div>
            <div className="code-body">
              <pre>
                <code>
{`{
  "name": "Hanane",
  "role": "Fullstack Developer",
  "skills": [
    "React.js",
    "Node.js",
    "MongoDB",
    "AI Automation"
  ],
  "passion": "AI Integration",
  "status": "Ready to deploy",
  "motto": "buildAwesomeThings();"
}`}
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
