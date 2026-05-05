import { useState, useCallback, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL || '/api';

export function useSuccessRates() {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, histRes] = await Promise.all([
        fetch(`${API}/history/stats`),
        fetch(`${API}/history?limit=50`),
      ]);
      const [statsData, histData] = await Promise.all([statsRes.json(), histRes.json()]);
      if (!statsRes.ok) throw new Error(statsData.error || 'Failed to load stats');
      setStats(statsData);
      setHistory(Array.isArray(histData) ? histData : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const resolveResult = useCallback(async (predictionId, homeGoals, awayGoals) => {
    const res = await fetch(`${API}/history/${predictionId}/resolve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ homeGoals, awayGoals }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to resolve');
    await fetchStats();
    return data;
  }, [fetchStats]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  return { stats, history, loading, error, fetchStats, resolveResult };
}
