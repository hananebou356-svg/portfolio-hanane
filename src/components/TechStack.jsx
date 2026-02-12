import './TechStack.css';

const TechStack = () => {
  const techs = [
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'n8n', icon: 'https://n8n.io/images/n8n-logo.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }
  ];

  return (
    <section id="stack" className="tech-stack">
      <div className="container">
        <h3 className="stack-title">Technologies I Master</h3>
        <div className="tech-grid">
          {techs.map((tech, index) => (
            <div key={index} className="tech-item">
              <div className="icon-box">
                <img src={tech.icon} alt={tech.name} />
              </div>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
