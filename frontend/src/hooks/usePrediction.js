import { useState, useCallback } from "react";
import axios from "axios";

export function usePrediction() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const predict = useCallback(async (homeTeam, awayTeam) => {
    setLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const { data } = await axios.post("/api/predict", { homeTeam, awayTeam });
      setPrediction(data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to generate prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { prediction, loading, error, predict };
}

export function useTeams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTeams = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/teams");
      setTeams(data);
    } catch {
      // Use fallback teams if API unavailable
      setTeams([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { teams, loading, fetchTeams };
}
