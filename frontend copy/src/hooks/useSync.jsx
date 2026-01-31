import { useState, useCallback } from 'react';
import { syncProgress } from '../services/api';

export const useSync = () => {
  const [isSyncing, setIsSyncing] = useState(false);

  const syncData = useCallback(async (progressData) => {
    setIsSyncing(true);
    try {
      const result = await syncProgress(progressData);
      return result;
    } catch (error) {
      throw error;
    } finally {
      setIsSyncing(false);
    }
  }, []);

  return { syncData, isSyncing };
};