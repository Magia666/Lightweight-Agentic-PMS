import React, { useMemo } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';
import { cn } from '../lib/utils';
import { CircleDot, CircleDashed, CheckCircle2 } from 'lucide-react';

interface ColumnProps {
  status: TaskStatus;
  tasks: Task[];
  title: string;
}

const statusColors = {
  todo: 'bg-indigo-500',
  in_progress: 'bg-amber-500',
  done: 'bg-emerald-500'
};

export function Column({ status, tasks, title }: ColumnProps) {
  const taskIds = useMemo(() => tasks.map((t) => t.id), [tasks]);

  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: {
      type: 'Column',
      status,
    },
  });

  return (
    <div className="flex flex-col space-y-4 w-[320px] shrink-0">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center shadow-sm">
           <span className={cn("w-2 h-2 rounded-full mr-2", statusColors[status])}></span>
           {title} <span className="ml-2 text-xs opacity-50">({tasks.length})</span>
        </h3>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          'flex flex-col gap-3 flex-1 min-h-[500px] p-2 -mx-2 rounded-xl transition-colors',
          isOver && 'glass ring-1 ring-white/10 ring-inset'
        )}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
        {tasks.length === 0 && !isOver && (
          <div className="h-full border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center text-sm text-slate-500 font-medium">
            拖拽任务至此
          </div>
        )}
      </div>
    </div>
  );
}
