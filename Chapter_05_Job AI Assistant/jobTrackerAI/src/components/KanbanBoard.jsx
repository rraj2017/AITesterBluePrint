import React, { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Column } from './Column';
import { JobCard } from './JobCard';
import { COLUMNS } from '../utils/constants';

export function KanbanBoard({ jobs, setJobs, updateJob, onEdit, onDelete }) {
  const [activeJob, setActiveJob] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Require 5px movement before dragging starts (allows clicks on links/buttons)
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event) => {
    const { active } = event;
    const job = jobs.find((j) => j.id === active.id);
    setActiveJob(job);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type !== 'Column';
    const isOverTask = over.data.current?.type !== 'Column';
    const isOverColumn = over.data.current?.type === 'Column' || COLUMNS.find(c => c.id === over.id);

    if (!isActiveTask) return;

    setJobs((jobs) => {
      const activeIndex = jobs.findIndex((t) => t.id === activeId);
      const overIndex = jobs.findIndex((t) => t.id === overId);

      // Dropping a Task over another Task
      if (isOverTask) {
        if (jobs[activeIndex].status !== jobs[overIndex].status) {
          const newJobs = [...jobs];
          newJobs[activeIndex].status = jobs[overIndex].status;
          return arrayMove(newJobs, activeIndex, overIndex);
        }
        return arrayMove(jobs, activeIndex, overIndex);
      }

      // Dropping a Task over a empty Column
      if (isOverColumn) {
        if (jobs[activeIndex].status !== overId) {
          const newJobs = [...jobs];
          newJobs[activeIndex].status = overId;
          return arrayMove(newJobs, activeIndex, overIndex);
        }
      }

      return jobs;
    });
  };

  const handleDragEnd = async (event) => {
    setActiveJob(null);
    const { active, over } = event;
    if (!over) return;

    // Find the final job state
    const job = jobs.find((j) => j.id === active.id);
    if (job) {
      // Save it to DB in background
      await updateJob(job);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 h-[calc(100vh-140px)] overflow-x-auto pb-4">
        {COLUMNS.map((col) => (
          <Column
            key={col.id}
            column={col}
            jobs={jobs.filter((j) => j.status === col.id)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      <DragOverlay>
        {activeJob ? (
          <div className="opacity-90 transform rotate-3">
            <JobCard
              job={activeJob}
              colorAccent={COLUMNS.find(c => c.id === activeJob.status)?.color}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
