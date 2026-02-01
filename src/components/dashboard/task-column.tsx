'use client';

import type { Task, TaskStatus } from '@/lib/mock-data';
import { TaskCard } from './task-card';

type TaskColumnProps = {
  status: TaskStatus;
  tasks: Task[];
};

export function TaskColumn({ status, tasks }: TaskColumnProps) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-lg bg-secondary/50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">{status}</h3>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-sm font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <div className="flex h-full items-center justify-center rounded-md border-2 border-dashed border-border bg-background/50">
            <p className="text-sm text-muted-foreground">No tasks here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
