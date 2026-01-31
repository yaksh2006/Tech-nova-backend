// frontend/src/components/layout/Header.jsx
import React from 'react';
import { useApp } from '../../contexts/AppContext';

const Header = () => {
  const { user } = useApp();

  return (
    <header className="header">
      <div className="logo">
        <i className="logo-icon">📚</i>
        <h1>ShikshaSaathi</h1>
      </div>
      
      <div className="user-info">
        <div className="user-points">
          <span className="points">{user.points}</span>
          <span className="points-label">Points</span>
        </div>
        
        <div className="user-level">
          <span className="level">Level {user.level}</span>
        </div>
        
        <div className="user-profile">
          <div className="avatar">
            {user.name.charAt(0)}
          </div>
          <span className="user-name">{user.name}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;