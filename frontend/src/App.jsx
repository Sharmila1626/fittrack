import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import { LayoutDashboard, User, Activity, LogOut } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ProfilePage from './components/ProfilePage';
import './App.css';

function App() {
  const [user, setUser] = useState(null); // Stores the logged-in user info
  const [activities, setActivities] = useState([]);

  const loadData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/activities');
      setActivities(res.data);
    } catch (err) { console.error("Server Offline"); }
  };

  useEffect(() => {
    if (user) loadData(); // Only fetch data if logged in
  }, [user]);

  // LOGIN HANDLER
  const handleLogin = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    if (username && password) {
      // For now, any username/password works, but we save the "Name"
      setUser({ name: username, joined: new Date().toDateString() });
    } else {
      alert("Please enter both Username and Password");
    }
  };

  // If not logged in, show ONLY the login screen
  if (!user) {
    return (
      <div className="login-overlay">
        <div className="glass-card fade-in" style={{ width: '350px', textAlign: 'center' }}>
          <Activity size={40} color="#38bdf8" style={{ marginBottom: '1rem' }} />
          <h2>FitTrack Login</h2>
          <form onSubmit={handleLogin} style={{ marginTop: '1.5rem' }}>
            <input name="username" type="text" placeholder="Your Name" required />
            <input name="password" type="password" placeholder="Password" required />
            <button type="submit" className="submit-btn">Start Training</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <div className="logo"><Activity color="#38bdf8"/> FitTrack Pro</div>
          <nav style={{ flex: 1 }}>
            <Link to="/" className="nav-link"><LayoutDashboard size={20}/> Dashboard</Link>
            <Link to="/profile" className="nav-link"><User size={20}/> Profile</Link>
          </nav>
          <button onClick={() => setUser(null)} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f43f5e', width: '100%' }}>
            <LogOut size={20}/> Logout
          </button>
        </aside>

        <main className="main-viewport">
          <Routes>
            <Route path="/" element={<Dashboard activities={activities} onRefresh={loadData} user={user} />} />
            <Route path="/profile" element={<ProfilePage activities={activities} user={user} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;