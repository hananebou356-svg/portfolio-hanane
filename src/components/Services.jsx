import { Layout, Cpu, Workflow } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <Layout />,
      title: 'Fullstack Development',
      desc: 'Building responsive and scalable web applications using the latest technologies and best practices.',
      tags: ['React', 'Node', 'MongoDB']
    },
    {
      icon: <Cpu />,
      title: 'AI Integration',
      desc: 'Integrating advanced AI models and LLMs into your existing systems to enhance functionality and user experience.',
      tags: ['LLMs', 'Python', 'APIs']
    },
    {
      icon: <Workflow />,
      title: 'Workflow Automation',
      desc: 'Automating repetitive tasks and business processes using custom tools and AI-driven workflows.',
      tags: ['n8n', 'Make.com', 'Zapier']
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <div className="section-title-wrapper">
             <p className="badge">/ Services</p>
             <h2>High-end solutions for modern problems.</h2>
          </div>
          <button className="btn-secondary view-all">VIEW ALL SERVICES</button>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card glass-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-tags">
                {service.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
