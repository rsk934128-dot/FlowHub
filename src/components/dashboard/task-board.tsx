'use client';

import { useState } from 'react';
import { tasks, taskStatuses, type TaskPlatform } from '@/lib/mock-data';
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

const platforms: TaskPlatform[] = ['Jira', 'Trello', 'Slack', 'Google Workspace'];

export function TaskBoard() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<TaskPlatform[]>(platforms);

  const handlePlatformToggle = (platform: TaskPlatform) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform) 
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const filteredTasks = tasks.filter(task => selectedPlatforms.includes(task.platform));

  return (
    <Card className="h-full">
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
                    {platforms.map(platform => (
                         <DropdownMenuCheckboxItem
                            key={platform}
                            checked={selectedPlatforms.includes(platform)}
                            onCheckedChange={() => handlePlatformToggle(platform)}
                         >
                            {platform}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Task
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid h-[600px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {taskStatuses.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={filteredTasks.filter((task) => task.status === status)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
