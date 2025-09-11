import { tasks, taskStatuses } from '@/lib/mock-data';
import { TaskColumn } from './task-column';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Filter, Plus } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"

export function TaskBoard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-xl">Task Central</CardTitle>
        <div className="flex items-center gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Filter by Platform</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem checked>Jira</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem checked>Trello</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem>Slack</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem>Google Workspace</DropdownMenuCheckboxItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Task
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskStatuses.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={tasks.filter((task) => task.status === status)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
