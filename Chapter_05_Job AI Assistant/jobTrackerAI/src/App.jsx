import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { KanbanBoard } from './components/KanbanBoard';
import { JobFormModal } from './components/JobFormModal';
import { useJobs } from './hooks/useJobs';

function App() {
  const { jobs, setJobs, addJob, updateJob, deleteJob, importJobs, loading } = useJobs();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleAddJob = () => {
    setJobToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditJob = (job) => {
    setJobToEdit(job);
    setIsModalOpen(true);
  };

  const handleSaveJob = async (jobData) => {
    if (jobData.id) {
      await updateJob(jobData);
    } else {
      await addJob(jobData);
    }
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      await deleteJob(id);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `job-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (file) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const importedJobs = JSON.parse(e.target.result);
          if (Array.isArray(importedJobs)) {
            if (window.confirm(`Are you sure you want to import ${importedJobs.length} jobs? This will overwrite existing data.`)) {
              await importJobs(importedJobs);
            }
          } else {
            alert('Invalid JSON format. Expected an array of jobs.');
          }
        } catch (error) {
          alert('Error parsing JSON file.');
          console.error(error);
        }
      };
      reader.readAsText(file);
    }
  };

  const filteredJobs = useMemo(() => {
    if (!searchQuery) return jobs;
    const lowerQuery = searchQuery.toLowerCase();
    return jobs.filter(
      (j) =>
        j.company.toLowerCase().includes(lowerQuery) ||
        j.role.toLowerCase().includes(lowerQuery)
    );
  }, [jobs, searchQuery]);

  return (
    <div className="min-h-screen">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-screen flex flex-col">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onAddJob={handleAddJob}
          onExport={handleExport}
          onImport={handleImport}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <KanbanBoard
            jobs={filteredJobs}
            setJobs={setJobs}
            updateJob={updateJob}
            onEdit={handleEditJob}
            onDelete={handleDeleteJob}
          />
        )}
      </main>

      <JobFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveJob}
        jobToEdit={jobToEdit}
      />
    </div>
  );
}

export default App;
