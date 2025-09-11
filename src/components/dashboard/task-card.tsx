import type { Task } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { PlatformIcon } from '../icons/platform-icon';
import { cn } from '@/lib/utils';
import { GripVertical } from 'lucide-react';

type TaskCardProps = {
  task: Task;
};

export function TaskCard({ task }: TaskCardProps) {
    const priorityVariant = {
        High: 'destructive',
        Medium: 'secondary',
        Low: 'outline',
    } as const;

  return (
    <TooltipProvider>
    <Card className="group cursor-grab active:cursor-grabbing">
      <CardContent className="p-3">
        <div className="flex items-start justify-between">
            <p className="font-semibold leading-tight pr-4">{task.title}</p>
            <GripVertical className="h-5 w-5 text-muted-foreground/50 transition-colors group-hover:text-muted-foreground" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tooltip>
                <TooltipTrigger>
                    <PlatformIcon platform={task.platform} className="h-5 w-5 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                    <p>Platform: {task.platform}</p>
                </TooltipContent>
            </Tooltip>
            <Badge variant={priorityVariant[task.priority]} className="capitalize">{task.priority}</Badge>
          </div>
          <Tooltip>
            <TooltipTrigger>
              <Avatar className="h-7 w-7">
                <AvatarImage src={task.assignee.avatar.imageUrl} alt={task.assignee.name} data-ai-hint={task.assignee.avatar.imageHint} />
                <AvatarFallback>{task.assignee.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent>
              <p>Assignee: {task.assignee.name}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </CardContent>
    </Card>
    </TooltipProvider>
  );
}
