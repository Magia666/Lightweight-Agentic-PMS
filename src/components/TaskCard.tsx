import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '../types';
import { cn } from '../lib/utils';
import { User, AlertCircle, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const priorityColors = {
    low: 'bg-slate-500/20 text-slate-400',
    medium: 'bg-indigo-500/20 text-indigo-300',
    high: 'bg-rose-500/20 text-rose-300',
  };

  const priorityLabels = {
    low: '低优先级',
    medium: '中优先级',
    high: '紧急',
  };

  const statusBorders = {
    todo: 'border-l-4 border-l-indigo-500',
    in_progress: 'border-l-4 border-l-amber-500 bg-white/[0.08]',
    done: 'border-l-4 border-l-emerald-500 opacity-70',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        'glass-card group relative flex flex-col p-4 rounded-xl shadow-sm transition-all hover:shadow-md cursor-grab outline-none border-t border-r border-b border-white/10',
        statusBorders[task.status],
        isDragging && 'opacity-50 ring-1 ring-indigo-500 ring-offset-2 ring-offset-[#0a0a1a] z-50 cursor-grabbing'
      )}
    >
      <div className="flex justify-between items-start mb-2 outline-none">
        <span className={cn('px-2 py-0.5 rounded text-[10px] uppercase font-bold flex items-center tracking-wider', priorityColors[task.priority])}>
          {task.priority === 'high' && <AlertCircle className="w-3 h-3 inline mr-1 -mt-0.5" />}
          {priorityLabels[task.priority]}
        </span>
        <span className="text-[10px] text-slate-500 font-mono tracking-tighter">#{task.id.split('-')[1] || '000'}</span>
      </div>
      
      <h4 className={cn("font-medium text-slate-200 mb-1 leading-snug", task.status === 'done' && 'line-through text-slate-400')}>{task.title}</h4>
      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{task.description}</p>
      
      <div className="mt-3 flex items-center justify-between outline-none">
        <div className="flex items-center text-slate-500 text-[11px] gap-1.5 font-medium tracking-tight">
           <Calendar className="w-3.5 h-3.5 text-slate-400" />
           <span>{format(new Date(task.created_at), 'MMM d')}</span>
        </div>
        
        {task.assignee && (
          <div 
            className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 border border-white/10 shadow-inner" 
            title={`Assigned to ${task.assignee}`}
          >
             {task.assignee === 'Hermes Agent' ? (
                <span className="text-[9px] font-bold text-teal-400 uppercase tracking-tighter mix-blend-screen">AI</span>
             ) : (
                <User className="w-3.5 h-3.5 text-slate-300" />
             )}
          </div>
        )}
      </div>
    </div>
  );
}
