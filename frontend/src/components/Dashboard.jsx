import React from 'react';
import axios from 'axios';
import { Footprints, Droplets, Flame, PlusCircle, Trash2, Trophy } from 'lucide-react';

const Dashboard = ({ activities, onRefresh }) => {
  // 1. Calculate Fitness Metrics
  const steps = activities.filter(a => a.type === 'Steps').reduce((s, c) => s + Number(c.value), 0);
  const water = activities.filter(a => a.type === 'Water').reduce((s, c) => s + Number(c.value), 0);
  
  // Professional fitness math: ~0.04 calories per step
  const calories = (steps * 0.04).toFixed(1);
  const stepGoal = 10000;
  const progressPerc = Math.min((steps / stepGoal) * 100, 100);

  // 2. Add Activity
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/activities', {
        type: e.target.type.value,
        value: e.target.value.value
      });
      onRefresh();
      e.target.reset();
    } catch (err) {
      alert("Error: Check if server.js is running on port 5000!");
    }
  };

  // 3. Delete Activity
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/activities/${id}`);
      onRefresh();
    } catch (err) {
      console.error("Delete failed");
    }
  };

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Athlete Dashboard</h1>
        <p style={{ color: 'var(--text-dim)' }}>Welcome back. Discipline is the bridge to your goals.</p>
      </header>

      {/* Metric Cards Row */}
      <div className="stats-grid">
        <div className="stat-card">
          <div style={{ background: '#38bdf822', padding: '12px', borderRadius: '12px' }}><Footprints color="#38bdf8" /></div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Steps Progress</p>
            <h3>{steps.toLocaleString()} / {stepGoal}</h3>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${progressPerc}%` }}></div></div>
          </div>
        </div>

        <div className="stat-card">
          <div style={{ background: '#fb718522', padding: '12px', borderRadius: '12px' }}><Flame color="#fb7185" /></div>
          <div><p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Estimated Burn</p><h3>{calories} kcal</h3></div>
        </div>

        <div className="stat-card">
          <div style={{ background: '#60a5fa22', padding: '12px', borderRadius: '12px' }}><Droplets color="#60a5fa" /></div>
          <div><p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Hydration</p><h3>{water} ml</h3></div>
        </div>
      </div>

      {/* Input and History Row */}
      <div className="action-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        
        {/* Quick Log Form */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', gap: '10px' }}><PlusCircle color="#38bdf8" /> Log Training</h3>
          <form onSubmit={handleAdd}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Activity Type</label>
            <select name="type">
              <option value="Steps">Steps Taken</option>
              <option value="Water">Water Intake (ml)</option>
            </select>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Amount</label>
            <input name="value" type="number" placeholder="e.g. 500" required />
            <button type="submit" className="submit-btn">Update My Stats</button>
          </form>
        </div>

        {/* Activity List */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', gap: '10px' }}><Trophy color="#fbbf24" /> Recent Logs</h3>
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {activities.length === 0 ? (
              <p style={{ color: 'var(--text-dim)', textAlign: 'center', marginTop: '2rem' }}>No data logged today yet.</p>
            ) : (
              activities.map(log => (
                <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontWeight: 700, display: 'block' }}>{log.type}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{log.time} • {log.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 800 }}>+{log.value}</span>
                    <button onClick={() => handleDelete(log.id)} style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;