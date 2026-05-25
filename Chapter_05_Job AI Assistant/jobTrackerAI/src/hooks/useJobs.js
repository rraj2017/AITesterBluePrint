import { useState, useEffect, useCallback } from 'react';
import * as db from '../db/db';

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const data = await db.getJobs();
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const addJob = async (job) => {
    const newJob = {
      ...job,
      id: crypto.randomUUID(),
      dateApplied: job.dateApplied || Date.now(),
    };
    await db.addJob(newJob);
    setJobs(prev => [...prev, newJob]);
  };

  const updateJob = async (updatedJob) => {
    await db.updateJob(updatedJob);
    setJobs(prev => prev.map(job => (job.id === updatedJob.id ? updatedJob : job)));
  };

  const deleteJob = async (id) => {
    await db.deleteJob(id);
    setJobs(prev => prev.filter(job => job.id !== id));
  };

  const importJobs = async (importedJobs) => {
    await db.clearAllJobs();
    const promises = importedJobs.map(job => db.addJob(job));
    await Promise.all(promises);
    await fetchJobs();
  };

  return {
    jobs,
    loading,
    addJob,
    updateJob,
    deleteJob,
    importJobs,
    setJobs // Exposing for optimistic updates during DnD
  };
}
