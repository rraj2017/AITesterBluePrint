import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ExternalLink, Edit2, Trash2, Calendar, FileText, IndianRupee, Briefcase } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function JobCard({ job, onEdit, onDelete, colorAccent }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: job.id, data: { ...job } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const formattedDate = job.dateApplied
    ? formatDistanceToNow(new Date(job.dateApplied), { addSuffix: true })
    : 'Unknown date';

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group relative bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 cursor-grab active:cursor-grabbing mb-3 border-l-4 ${colorAccent} ${
        isDragging ? 'opacity-50 ring-2 ring-blue-500' : 'hover:shadow-md'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg leading-tight truncate mr-2">
          {job.role}
        </h3>
        {job.link && (
          <a
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition-colors"
            onPointerDown={(e) => e.stopPropagation()} // Prevent drag when clicking link
          >
            <ExternalLink size={18} />
          </a>
        )}
      </div>

      <p className="text-gray-600 dark:text-gray-400 font-medium mb-3 truncate">
        {job.company}
      </p>

      <div className="flex flex-col gap-1.5 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1.5">
          <Calendar size={14} />
          <span>{formattedDate}</span>
        </div>
        
        {job.resume && (
          <div className="flex items-center gap-1.5">
            <FileText size={14} />
            <span className="truncate">{job.resume}</span>
          </div>
        )}

        {job.salary && (
          <div className="flex items-center gap-1.5">
            <IndianRupee size={14} />
            <span>{job.salary}</span>
          </div>
        )}

        {job.source && (
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold">
            <Briefcase size={14} />
            <span>{job.source}</span>
          </div>
        )}
      </div>

      <div
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 bg-white/90 dark:bg-gray-800/90 rounded p-1 shadow-sm"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onEdit(job)}
          className="p-1 text-gray-500 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-gray-700 rounded transition-colors"
          title="Edit Job"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="p-1 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-gray-700 rounded transition-colors"
          title="Delete Job"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
