import './Stats.css';

const Stats = () => {
  const stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '20+', label: 'Projects Done' },
    { value: '100%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support' }
  ];

  return (
    <div className="stats-section">
      <div className="container stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <h2 className="stat-value">{stat.value}</h2>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
