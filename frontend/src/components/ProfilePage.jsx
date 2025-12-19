import React from 'react';
import { Award, Zap, ShieldCheck, User as UserIcon } from 'lucide-react';

const ProfilePage = ({ activities, user }) => {
  // Logic: Calculate stats
  const activeDays = [...new Set(activities.map(a => a.date))].length;
  
  return (
    <div className="fade-in">
      <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ width: '80px', height: '80px', background: 'var(--accent)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#000', fontWeight: 800, fontSize: '1.5rem' }}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 style={{ fontSize: '1.8rem' }}>{user.name}</h2>
          <p style={{ color: 'var(--text-dim)' }}>Athlete Profile • Joined {user.joined}</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <Zap color="orange" />
          <div><p>Consistency</p><h3>{activeDays} Day Streak</h3></div>
        </div>
        <div className="stat-card">
          <Award color="#fbbf24" />
          <div><p>Rank</p><h3>{activeDays > 5 ? 'Pro' : 'Rookie'}</h3></div>
        </div>
        <div className="stat-card">
          <ShieldCheck color="#22c55e" />
          <div><p>Status</p><h3>Verified</h3></div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;