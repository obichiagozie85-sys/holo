import { useState, useCallback } from 'react';

const API = import.meta.env.VITE_API_URL || '/api';

export function useFixtures() {
  const [fixtures, setFixtures] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFixtures = useCallback(async ({ competitions = 'PL,PD,BL1,SA,FL1,CL', days = 7 } = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API}/fixtures?competitions=${competitions}&days=${days}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.details || data.error || 'Failed to fetch fixtures');
      setFixtures(data);
    } catch (err) {
      setError(err.message);
      setFixtures(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMatchDetail = useCallback(async (matchId) => {
    const res = await fetch(`${API}/fixtures/${matchId}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.details || data.error || 'Failed to fetch match');
    return data;
  }, []);

  return { fixtures, loading, error, fetchFixtures, fetchMatchDetail };
}
