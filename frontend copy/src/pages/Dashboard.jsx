import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext';
import SubjectCard from '../components/learning/SubjectCard';
import Badge from '../components/gamification/Badge';
import ProgressBar from '../components/gamification/ProgressBar';
import GlassPanel from '../components/ui/GlassPanel';

const Dashboard = () => {
  const { user, language } = useApp();

  const subjects = [
    {
      id: 'math',
      title: { english: 'Mathematics', odia: 'ଗଣିତ' },
      icon: '🧮',
      progress: 65,
      color: 'blue',
      lessons: 12
    },
    {
      id: 'science',
      title: { english: 'Science', odia: 'ବିଜ୍ଞାନ' },
      icon: '🔬',
      progress: 40,
      color: 'green',
      lessons: 8
    },
    {
      id: 'odia',
      title: { english: 'Odia Language', odia: 'ଓଡ଼ିଆ ଭାଷା' },
      icon: '📜',
      progress: 80,
      color: 'orange',
      lessons: 15
    },
    {
      id: 'history',
      title: { english: 'History', odia: 'ଇତିହାସ' },
      icon: '🏛️',
      progress: 30,
      color: 'purple',
      lessons: 10
    }
  ];

  const recentBadges = [
    { id: 'math-master', name: 'Math Wizard', icon: '⭐' },
    { id: 'quick-learner', name: 'Quick Learner', icon: '⚡' },
    { id: 'odia-scholar', name: 'Odia Scholar', icon: '📚' }
  ];

  return (
    <div className="dashboard-container">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="welcome-section"
      >
        <h1 className="welcome-title">
          {language === 'odia' ? 'ସ୍ୱାଗତ' : 'Welcome'},{" "}
          <span className="gradient-text">{user.name}!</span>
        </h1>
        <p className="welcome-subtitle">
          {language === 'odia' 
            ? 'ଆଜି ଆପଣ କଣ ଶିଖିବେ?' 
            : 'What would you like to learn today?'
          }
        </p>
      </motion.div>

      {/* Progress Overview */}
      <GlassPanel className="progress-overview">
        <h3 className="section-title">
          {language === 'odia' ? 'ଆପଣଙ୍କ ପ୍ରଗତି' : 'Your Progress'}
        </h3>
        <ProgressBar progress={45} />
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">{user.points}</span>
            <span className="stat-label">Points</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{user.badges.length}</span>
            <span className="stat-label">Badges</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">12</span>
            <span className="stat-label">Lessons</span>
          </div>
        </div>
      </GlassPanel>

      {/* Subjects Grid */}
      <section className="subjects-section">
        <h3 className="section-title">
          {language === 'odia' ? 'ବିଷୟଗୁଡିକ' : 'Subjects'}
        </h3>
        <div className="subjects-grid">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <SubjectCard {...subject} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Achievements */}
      <GlassPanel className="achievements-section">
        <h3 className="section-title">
          {language === 'odia' ? 'ସାଧନାଗୁଡିକ' : 'Recent Achievements'}
        </h3>
        <div className="badges-grid">
          {recentBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2, type: "spring" }}
            >
              <Badge {...badge} />
            </motion.div>
          ))}
        </div>
      </GlassPanel>

      {/* Daily Challenge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="daily-challenge"
      >
        <div className="challenge-content">
          <span className="challenge-badge">🔥</span>
          <div>
            <h4 className="challenge-title">
              {language === 'odia' ? 'ଆଜିର ଚାଲେଞ୍ଜ' : 'Daily Challenge'}
            </h4>
            <p className="challenge-desc">
              {language === 'odia' 
                ? '୫ ଟି ଗଣିତ ପ୍ରଶ୍ନ ସମାଧାନ କରନ୍ତୁ'
                : 'Solve 5 math problems'
              }
            </p>
          </div>
          <button className="challenge-button">
            {language === 'odia' ? 'ଆରମ୍ଭ କରନ୍ତୁ' : 'Start'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;