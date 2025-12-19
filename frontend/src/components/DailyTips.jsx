import { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';
import axios from 'axios';

const DailyTips = () => {
  const [tip, setTip] = useState("Loading your daily health tip...");

  useEffect(() => {
    const fetchTip = async () => {
      try {
        // Using Advice Slip API (Free & reliable for projects)
        const res = await axios.get('https://api.adviceslip.com/advice');
        setTip(res.data.slip.advice);
      } catch (err) {
        setTip("Stay hydrated and keep moving for a healthy life!");
      }
    };
    fetchTip();
  }, []);

  return (
    <div className="glass-card tip-container">
      <div className="tip-header">
        <Lightbulb size={20} color="#fbbf24" />
        <h4>Daily Health Insight</h4>
      </div>
      <p className="tip-text">"{tip}"</p>
    </div>
  );
};

export default DailyTips;