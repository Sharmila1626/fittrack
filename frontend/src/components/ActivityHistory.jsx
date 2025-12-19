import { Trash2 } from 'lucide-react';

const ActivityHistory = ({ activities, onDelete }) => {
  return (
    <div className="glass-card">
      <h3>Recent Logs</h3>
      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Value</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {activities.map(a => (
            <tr key={a.id}>
              <td>{a.date}</td>
              <td style={{textTransform: 'capitalize'}}>{a.type}</td>
              <td>{a.value}</td>
              <td>
                <button className="delete-btn" onClick={() => onDelete(a.id)}>
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ActivityHistory;