import type { Task, TaskStatus } from '@/lib/mock-data';
import { TaskCard } from './task-card';

type TaskColumnProps = {
  status: TaskStatus;
  tasks: Task[];
};

export function TaskColumn({ status, tasks }: TaskColumnProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg bg-secondary/50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">{status}</h3>
        <span className="text-sm font-medium text-muted-foreground bg-secondary rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <p className="text-sm text-muted-foreground p-4 text-center">No tasks</p>
        )}
      </div>
    </div>
  );
}
