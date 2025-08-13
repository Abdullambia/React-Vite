// src/components/DashboardCard.jsx
import React from 'react';

const DashboardCard = ({ title, icon, children, className }) => {
  return (
    <div className={`dashboard-card ${className}`}>
      <div className="card-header">
        <span className={`icon icon-${icon}`}></span>
        <h4 className="card-title">{title}</h4>
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};

export default DashboardCard; 