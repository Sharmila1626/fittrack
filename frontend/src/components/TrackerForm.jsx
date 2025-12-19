import { useState } from 'react';
import axios from 'axios';
import { PlusCircle, Info } from 'lucide-react';

const TrackerForm = ({ onActivityAdded }) => {
  const [type, setType] = useState('steps');
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic Validation: Prevent empty or negative submissions
    if (!value || value <= 0) {
      alert("Please enter a valid positive number.");
      return;
    }

    setLoading(true);

    try {
      // POST request to your backend server
      await axios.post('http://localhost:5000/api/activities', { 
        type: type, 
        value: Number(value) 
      });

      // Clear input after successful submission
      setValue('');
      
      // Trigger the parent fetch function to update the Dashboard and History
      if (onActivityAdded) {
        onActivityAdded();
      }
    } catch (err) {
      console.error("Submission failed:", err);
      alert("Error: Backend server is not responding. Ensure 'node server.js' is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card form-container">
      <div className="form-header">
        <PlusCircle size={20} color="#38bdf8" />
        <h3>Log New Metric</h3>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Activity Type</label>
          <select 
            value={type} 
            onChange={(e) => setType(e.target.value)}
            disabled={loading}
          >
            <option value="steps">Steps Walked</option>
            <option value="water">Water Intake (ml)</option>
            <option value="weight">Current Weight (kg)</option>
          </select>
        </div>

        <div className="input-group">
          <label>Value</label>
          <input 
            type="number" 
            placeholder={type === 'steps' ? "e.g. 5000" : "e.g. 250"} 
            value={value} 
            onChange={(e) => setValue(e.target.value)}
            disabled={loading}
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Logging..." : "Add to Dashboard"}
        </button>

        <div className="form-footer">
          <Info size={14} />
          <small>Data is saved to your local backend server.</small>
        </div>
      </form>
    </div>
  );
};

export default TrackerForm;