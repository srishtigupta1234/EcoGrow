import React from 'react';
import './styles.css';

const SidebarItem = ({ item, activeTab, setActiveTab }) => {
  return (
    <div
      onClick={() => setActiveTab(item.id)}
      className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
    >
      {item.icon}
      <span className="sidebar-label">{item.label}</span>
    </div>
  );
};

export default SidebarItem;