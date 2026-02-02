import { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState({ totalUsers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/analytics');
        setAnalytics(res.data.data);
      } catch (err) {
        console.error('Failed to fetch analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{analytics.totalUsers}</p>
        </div>
      </div>
    </div>
  );
}