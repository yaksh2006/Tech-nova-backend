// frontend/src/contexts/AppContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Student Name',
    points: 1250,
    level: 5,
    badges: ['Quick Learner', 'Quiz Master', 'Streak Builder']
  });
  
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', progress: 65, icon: 'calculate' },
    { id: 2, name: 'Science', progress: 42, icon: 'biotech' },
    { id: 3, name: 'Odia Language', progress: 78, icon: 'translate' },
    { id: 4, name: 'Social Studies', progress: 35, icon: 'public' }
  ]);
  
  const [leaderboard, setLeaderboard] = useState([
    { id: 1, name: 'Rahul Sharma', points: 2100 },
    { id: 2, name: 'Priya Patel', points: 1950 },
    { id: 3, name: 'Amit Kumar', points: 1800 },
    { id: 4, name: 'Student Name', points: 1250 },
    { id: 5, name: 'Sneha Mishra', points: 1100 }
  ]);

  const value = {
    user,
    setUser,
    subjects,
    setSubjects,
    leaderboard,
    setLeaderboard
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};