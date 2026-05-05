import { useState, useCallback } from 'react';

const API = import.meta.env.VITE_API_URL || '/api';

export function useAnalysis() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = useCallback(async ({ matchId, homeTeamName, awayTeamName, mode, competition }) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`${API}/analysis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matchId, homeTeamName, awayTeamName, mode, competition }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.details || data.error || 'Analysis failed');
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => { setResult(null); setError(null); }, []);

  return { result, loading, error, analyze, reset };
}
